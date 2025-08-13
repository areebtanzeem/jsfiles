(window.webpackJsonp = window.webpackJsonp || []).push([
    [1199], {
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
                s = n(42);

            function l(e, t) {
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
                    }(s, e);
                    var t, n, r, o = f(s);

                    function s() {
                        return l(this, s), o.apply(this, arguments)
                    }
                    return t = s, (n = [{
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
                                var s = n[0];
                                return this.delete("/v2/admin/tenants/".concat(a, "/domains/").concat(r, "/categories/").concat(c, "/resourceList/").concat(o, "/scheduleList/").concat(n[0].icalUid), {
                                    params: Object.assign(Object.assign({}, i), {
                                        masterId: s.masterId,
                                        recurrenceId: s.recurrenceId
                                    })
                                })
                            }
                            var l = n.map((function(e) {
                                return {
                                    icalUid: e.icalUid,
                                    organizerEmail: e.masterId,
                                    recurrenceId: e.recurrenceId,
                                    selectedDate: e.selectedDate
                                }
                            }));
                            return this.delete("/v2/admin/tenants/".concat(a, "/domains/").concat(r, "/categories/").concat(c, "/resourceList/").concat(o, "/scheduleList"), {
                                params: i,
                                data: l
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
                    }), s
                }(s.a);
            g.servicePath = "/calendar", v([Object(o.a)("exact")], g.prototype, "updateResourceCategoryListOrder", null), v([Object(o.a)("exact")], g.prototype, "createResourceCategory", null), v([Object(o.c)(), Object(o.a)("exact")], g.prototype, "createResource", null), v([Object(o.a)("exact")], g.prototype, "updateResource", null), v([Object(o.a)("exact")], g.prototype, "updateResourceCategoryName", null), v([Object(o.a)("exact")], g.prototype, "updateSharedResources", null);
            var h = new g;
            t.a = h
        },
        1985: function(e, t, n) {
            "use strict";
            var a = n(0),
                r = n.n(a),
                c = n(21),
                o = n.n(c),
                i = n(1761),
                s = n(144),
                l = n(37),
                u = function(e, t) {
                    var n = {};
                    for (var a in e) Object.prototype.hasOwnProperty.call(e, a) && t.indexOf(a) < 0 && (n[a] = e[a]);
                    if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
                        var r = 0;
                        for (a = Object.getOwnPropertySymbols(e); r < a.length; r++) t.indexOf(a[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, a[r]) && (n[a[r]] = e[a[r]])
                    }
                    return n
                };
            t.a = function(e) {
                var t = e.className,
                    n = void 0 === t ? "" : t,
                    a = e.disabled,
                    c = void 0 !== a && a,
                    m = e.name,
                    d = e.options,
                    f = e.value,
                    b = e.onChange,
                    p = u(e, ["className", "disabled", "name", "options", "value", "onChange"]),
                    y = Object(s.b)(),
                    v = d.find((function(e) {
                        return e.value === f
                    }));
                return void 0 === v ? null : r.a.createElement("div", {
                    className: o()("lw_selectbox", n),
                    onClick: Object(l.b)()
                }, r.a.createElement("label", {
                    className: "lw_selectbox_label",
                    htmlFor: y
                }, Object(i.a)(v)), r.a.createElement("select", Object.assign({
                    className: "lw_selectbox_source",
                    id: y,
                    disabled: c,
                    name: m,
                    value: f,
                    onChange: b
                }, p), d.map((function(e) {
                    return r.a.createElement("option", {
                        key: e.value,
                        value: e.value
                    }, Object(i.a)(e))
                }))))
            }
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
            var s, l = [{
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
            }(s = Object(o.d)("/service/calendar/resource")() ? [{
                label: r.a.createElement(c.a, null, (function(e) {
                    return e("cal_equipment")
                })),
                link: "/service/calendar/resource"
            }] : []) || function(e) {
                if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
            }(s) || function(e, t) {
                if (e) {
                    if ("string" == typeof e) return i(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? i(e, t) : void 0
                }
            }(s) || function() {
                throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
            }(), [{
                label: r.a.createElement(c.a, null, (function(e) {
                    return e("calendar_company_group_title")
                })),
                link: "/service/calendar/domain"
            }]);
            t.a = l
        },
        2047: function(e, t, n) {
            var a = {
                "./af": 1787,
                "./af.js": 1787,
                "./ar": 1788,
                "./ar-dz": 1789,
                "./ar-dz.js": 1789,
                "./ar-kw": 1790,
                "./ar-kw.js": 1790,
                "./ar-ly": 1791,
                "./ar-ly.js": 1791,
                "./ar-ma": 1792,
                "./ar-ma.js": 1792,
                "./ar-ps": 1793,
                "./ar-ps.js": 1793,
                "./ar-sa": 1794,
                "./ar-sa.js": 1794,
                "./ar-tn": 1795,
                "./ar-tn.js": 1795,
                "./ar.js": 1788,
                "./az": 1796,
                "./az.js": 1796,
                "./be": 1797,
                "./be.js": 1797,
                "./bg": 1798,
                "./bg.js": 1798,
                "./bm": 1799,
                "./bm.js": 1799,
                "./bn": 1800,
                "./bn-bd": 1801,
                "./bn-bd.js": 1801,
                "./bn.js": 1800,
                "./bo": 1802,
                "./bo.js": 1802,
                "./br": 1803,
                "./br.js": 1803,
                "./bs": 1804,
                "./bs.js": 1804,
                "./ca": 1805,
                "./ca.js": 1805,
                "./cs": 1806,
                "./cs.js": 1806,
                "./cv": 1807,
                "./cv.js": 1807,
                "./cy": 1808,
                "./cy.js": 1808,
                "./da": 1809,
                "./da.js": 1809,
                "./de": 1810,
                "./de-at": 1811,
                "./de-at.js": 1811,
                "./de-ch": 1812,
                "./de-ch.js": 1812,
                "./de.js": 1810,
                "./dv": 1813,
                "./dv.js": 1813,
                "./el": 1814,
                "./el.js": 1814,
                "./en-au": 1815,
                "./en-au.js": 1815,
                "./en-ca": 1816,
                "./en-ca.js": 1816,
                "./en-gb": 1817,
                "./en-gb.js": 1817,
                "./en-ie": 1818,
                "./en-ie.js": 1818,
                "./en-il": 1819,
                "./en-il.js": 1819,
                "./en-in": 1820,
                "./en-in.js": 1820,
                "./en-nz": 1821,
                "./en-nz.js": 1821,
                "./en-sg": 1822,
                "./en-sg.js": 1822,
                "./eo": 1823,
                "./eo.js": 1823,
                "./es": 1824,
                "./es-do": 1825,
                "./es-do.js": 1825,
                "./es-mx": 1826,
                "./es-mx.js": 1826,
                "./es-us": 1827,
                "./es-us.js": 1827,
                "./es.js": 1824,
                "./et": 1828,
                "./et.js": 1828,
                "./eu": 1829,
                "./eu.js": 1829,
                "./fa": 1830,
                "./fa.js": 1830,
                "./fi": 1831,
                "./fi.js": 1831,
                "./fil": 1832,
                "./fil.js": 1832,
                "./fo": 1833,
                "./fo.js": 1833,
                "./fr": 1834,
                "./fr-ca": 1835,
                "./fr-ca.js": 1835,
                "./fr-ch": 1836,
                "./fr-ch.js": 1836,
                "./fr.js": 1834,
                "./fy": 1837,
                "./fy.js": 1837,
                "./ga": 1838,
                "./ga.js": 1838,
                "./gd": 1839,
                "./gd.js": 1839,
                "./gl": 1840,
                "./gl.js": 1840,
                "./gom-deva": 1841,
                "./gom-deva.js": 1841,
                "./gom-latn": 1842,
                "./gom-latn.js": 1842,
                "./gu": 1843,
                "./gu.js": 1843,
                "./he": 1844,
                "./he.js": 1844,
                "./hi": 1845,
                "./hi.js": 1845,
                "./hr": 1846,
                "./hr.js": 1846,
                "./hu": 1847,
                "./hu.js": 1847,
                "./hy-am": 1848,
                "./hy-am.js": 1848,
                "./id": 1849,
                "./id.js": 1849,
                "./is": 1850,
                "./is.js": 1850,
                "./it": 1851,
                "./it-ch": 1852,
                "./it-ch.js": 1852,
                "./it.js": 1851,
                "./ja": 1853,
                "./ja.js": 1853,
                "./jv": 1854,
                "./jv.js": 1854,
                "./ka": 1855,
                "./ka.js": 1855,
                "./kk": 1856,
                "./kk.js": 1856,
                "./km": 1857,
                "./km.js": 1857,
                "./kn": 1858,
                "./kn.js": 1858,
                "./ko": 1859,
                "./ko.js": 1859,
                "./ku": 1860,
                "./ku-kmr": 1861,
                "./ku-kmr.js": 1861,
                "./ku.js": 1860,
                "./ky": 1862,
                "./ky.js": 1862,
                "./lb": 1863,
                "./lb.js": 1863,
                "./lo": 1864,
                "./lo.js": 1864,
                "./lt": 1865,
                "./lt.js": 1865,
                "./lv": 1866,
                "./lv.js": 1866,
                "./me": 1867,
                "./me.js": 1867,
                "./mi": 1868,
                "./mi.js": 1868,
                "./mk": 1869,
                "./mk.js": 1869,
                "./ml": 1870,
                "./ml.js": 1870,
                "./mn": 1871,
                "./mn.js": 1871,
                "./mr": 1872,
                "./mr.js": 1872,
                "./ms": 1873,
                "./ms-my": 1874,
                "./ms-my.js": 1874,
                "./ms.js": 1873,
                "./mt": 1875,
                "./mt.js": 1875,
                "./my": 1876,
                "./my.js": 1876,
                "./nb": 1877,
                "./nb.js": 1877,
                "./ne": 1878,
                "./ne.js": 1878,
                "./nl": 1879,
                "./nl-be": 1880,
                "./nl-be.js": 1880,
                "./nl.js": 1879,
                "./nn": 1881,
                "./nn.js": 1881,
                "./oc-lnc": 1882,
                "./oc-lnc.js": 1882,
                "./pa-in": 1883,
                "./pa-in.js": 1883,
                "./pl": 1884,
                "./pl.js": 1884,
                "./pt": 1885,
                "./pt-br": 1886,
                "./pt-br.js": 1886,
                "./pt.js": 1885,
                "./ro": 1887,
                "./ro.js": 1887,
                "./ru": 1888,
                "./ru.js": 1888,
                "./sd": 1889,
                "./sd.js": 1889,
                "./se": 1890,
                "./se.js": 1890,
                "./si": 1891,
                "./si.js": 1891,
                "./sk": 1892,
                "./sk.js": 1892,
                "./sl": 1893,
                "./sl.js": 1893,
                "./sq": 1894,
                "./sq.js": 1894,
                "./sr": 1895,
                "./sr-cyrl": 1896,
                "./sr-cyrl.js": 1896,
                "./sr.js": 1895,
                "./ss": 1897,
                "./ss.js": 1897,
                "./sv": 1898,
                "./sv.js": 1898,
                "./sw": 1899,
                "./sw.js": 1899,
                "./ta": 1900,
                "./ta.js": 1900,
                "./te": 1901,
                "./te.js": 1901,
                "./tet": 1902,
                "./tet.js": 1902,
                "./tg": 1903,
                "./tg.js": 1903,
                "./th": 1904,
                "./th.js": 1904,
                "./tk": 1905,
                "./tk.js": 1905,
                "./tl-ph": 1906,
                "./tl-ph.js": 1906,
                "./tlh": 1907,
                "./tlh.js": 1907,
                "./tr": 1908,
                "./tr.js": 1908,
                "./tzl": 1909,
                "./tzl.js": 1909,
                "./tzm": 1910,
                "./tzm-latn": 1911,
                "./tzm-latn.js": 1911,
                "./tzm.js": 1910,
                "./ug-cn": 1912,
                "./ug-cn.js": 1912,
                "./uk": 1913,
                "./uk.js": 1913,
                "./ur": 1914,
                "./ur.js": 1914,
                "./uz": 1915,
                "./uz-latn": 1916,
                "./uz-latn.js": 1916,
                "./uz.js": 1915,
                "./vi": 1917,
                "./vi.js": 1917,
                "./x-pseudo": 1918,
                "./x-pseudo.js": 1918,
                "./yo": 1919,
                "./yo.js": 1919,
                "./zh-cn": 1920,
                "./zh-cn.js": 1920,
                "./zh-hk": 1921,
                "./zh-hk.js": 1921,
                "./zh-mo": 1922,
                "./zh-mo.js": 1922,
                "./zh-tw": 1923,
                "./zh-tw.js": 1923
            };

            function r(e) {
                var t = c(e);
                return n(t)
            }

            function c(e) {
                if (!n.o(a, e)) {
                    var t = new Error("Cannot find module '" + e + "'");
                    throw t.code = "MODULE_NOT_FOUND", t
                }
                return a[e]
            }
            r.keys = function() {
                return Object.keys(a)
            }, r.resolve = c, e.exports = r, r.id = 2047
        },
        2059: function(e, t, n) {
            "use strict";
            n.d(t, "b", (function() {
                return c
            })), n.d(t, "a", (function() {
                return o
            })), n.d(t, "c", (function() {
                return d
            })), n.d(t, "d", (function() {
                return j
            }));
            var a = n(10),
                r = function(e, t) {
                    return Object.values(t).find((function(t) {
                        return String(t.value) === String(e)
                    }))
                },
                c = function(e, t) {
                    var n = r(e, t);
                    return n && a.a.t(n.labelKey, n.labelInterpolation)
                },
                o = function(e, t) {
                    if (e === t.none.value) return Number.MAX_SAFE_INTEGER;
                    var n = r(e, t);
                    return null == n ? void 0 : n.days
                };

            function i(e) {
                return (i = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function s(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != i(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var a = n.call(e, t || "default");
                            if ("object" != i(a)) return a;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == i(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function l(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, c, o, i = [],
                            s = !0,
                            l = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                s = !1
                            } else
                                for (; !(s = (a = c.call(n)).done) && (i.push(a.value), i.length !== t); s = !0);
                        } catch (e) {
                            l = !0, r = e
                        } finally {
                            try {
                                if (!s && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (l) throw r
                            }
                        }
                        return i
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
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var m = function(e, t) {
                    switch (t) {
                        case "none":
                            return 0;
                        case "month":
                            return 30 * e;
                        case "year":
                            return 365 * e;
                        default:
                            return
                    }
                },
                d = function(e) {
                    var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : m;
                    return e.reduce((function(e, n) {
                        var a = l(n, 2),
                            r = a[0],
                            c = a[1];
                        switch (c) {
                            case "none":
                                return Object.assign(Object.assign({}, e), {
                                    none: {
                                        labelKey: "mobilesecurity.restriction.storeperiod.opn.none",
                                        value: t(r, c),
                                        days: m(r, c)
                                    }
                                });
                            case "month":
                                return Object.assign(Object.assign({}, e), s({}, "month_".concat(r), {
                                    labelKey: "pay.paymentcomplete.months",
                                    labelInterpolation: {
                                        N: r
                                    },
                                    value: t(r, c),
                                    days: m(r, c)
                                }));
                            case "year":
                                return Object.assign(Object.assign({}, e), s({}, "year_".concat(r), {
                                    labelKey: "archive.policy.years",
                                    labelInterpolation: {
                                        n: r
                                    },
                                    value: t(r, c),
                                    days: m(r, c)
                                }));
                            default:
                                return e
                        }
                    }), {})
                },
                f = n(0),
                b = n.n(f),
                p = n(139),
                y = n(44);

            function v(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, c, o, i = [],
                            s = !0,
                            l = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                s = !1
                            } else
                                for (; !(s = (a = c.call(n)).done) && (i.push(a.value), i.length !== t); s = !0);
                        } catch (e) {
                            l = !0, r = e
                        } finally {
                            try {
                                if (!s && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (l) throw r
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
            var h = function(e) {
                var t = e.onClose,
                    n = e.onConfirm,
                    a = e.dataPeriod,
                    r = e.alertMsgList,
                    c = e.descMsg,
                    o = e.checkMsg,
                    i = Object(p.a)().t,
                    s = v(Object(f.useState)(!1), 2),
                    l = s[0],
                    u = s[1];
                return b.a.createElement(b.a.Fragment, null, b.a.createElement("p", {
                    className: "desc",
                    dangerouslySetInnerHTML: {
                        __html: i("common.retentionperiod.deletealert.desc1", {
                            N: ' <strong class="point">'.concat(a, "</strong>")
                        })
                    }
                }), null == r ? void 0 : r.map((function(e) {
                    return b.a.createElement("p", {
                        className: "alert_text"
                    }, e)
                })), c && b.a.createElement("p", {
                    className: "desc"
                }, c), b.a.createElement("div", {
                    className: "check_contents"
                }, b.a.createElement("span", {
                    className: "check_cover"
                }, b.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_checkbox",
                    id: "alertCheck",
                    onChange: function(e) {
                        u(e.target.checked)
                    },
                    checked: l
                }), b.a.createElement("label", {
                    htmlFor: "alertCheck"
                }, o))), b.a.createElement("div", {
                    className: "btn_box"
                }, b.a.createElement("button", {
                    type: "button",
                    className: "lw_btn",
                    disabled: !l,
                    onClick: t
                }, i("common.cancel")), b.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_point",
                    disabled: !l,
                    onClick: n
                }, i("common.confirm"))))
            };

            function j() {
                return function(e) {
                    var t = e.dataPeriod,
                        n = e.alertMsgList,
                        a = e.titleMsg,
                        r = e.descMsg,
                        c = e.checkMsg,
                        o = e.handleConfirm;
                    Object(y.c)({
                        type: "alert",
                        title: a,
                        children: b.a.createElement(h, {
                            onClose: y.c.close,
                            onConfirm: function() {
                                y.c.close(), o()
                            },
                            dataPeriod: t,
                            alertMsgList: n,
                            descMsg: r,
                            checkMsg: c
                        }),
                        onClose: y.c.close
                    })
                }
            }
        },
        2596: function(e, t, n) {
            "use strict";
            n.r(t);
            var a = n(0),
                r = n.n(a),
                c = n(214),
                o = n(21),
                i = n.n(o),
                s = n(1695),
                l = n.n(s),
                u = n(139),
                m = n(1692),
                d = n(1756),
                f = n(1699),
                b = n(2059),
                p = n(44),
                y = n(6),
                v = n(15),
                g = n(25),
                h = n(1693),
                j = n(1697),
                O = n(1698),
                E = n(37),
                _ = n(1716);

            function S(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, c, o, i = [],
                            s = !0,
                            l = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                s = !1
                            } else
                                for (; !(s = (a = c.call(n)).done) && (i.push(a.value), i.length !== t); s = !0);
                        } catch (e) {
                            l = !0, r = e
                        } finally {
                            try {
                                if (!s && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (l) throw r
                            }
                        }
                        return i
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return I(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? I(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function I(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var w = function(e) {
                    var t = e.children,
                        n = e.initSettingMode,
                        c = void 0 !== n && n,
                        o = e.setDate,
                        s = void 0 !== o && o,
                        l = e.titleChildren,
                        m = e.settingChildren,
                        d = e.title,
                        f = e.value,
                        b = e.onSubmitHandler,
                        p = e.renderSelected,
                        y = Object(u.a)().t,
                        v = S(Object(a.useState)(c), 2),
                        g = v[0],
                        h = v[1],
                        j = Object(a.useCallback)((function() {
                            h((function(e) {
                                return !e
                            }))
                        }), []);
                    return Object(a.useEffect)((function() {
                        b.push((function() {
                            h(c)
                        }))
                    }), []), r.a.createElement("div", {
                        className: i()("option", {
                            being_setup: g
                        }),
                        onClick: Object(E.b)(j)
                    }, r.a.createElement("div", {
                        className: "hd"
                    }, r.a.createElement("em", null, d), l), r.a.createElement("button", {
                        type: "button",
                        className: "btn_setup"
                    }, y("common.set.btn")), r.a.createElement("div", {
                        className: "set"
                    }, p(f)), r.a.createElement("div", {
                        className: i()("setting", {
                            set_date: s
                        })
                    }, m), t)
                },
                k = function(e) {
                    var t = e.title,
                        n = e.children,
                        a = Object(_.a)().isFreePlan;
                    return r.a.createElement(r.a.Fragment, null, r.a.createElement("h4", {
                        className: "h_tit"
                    }, t), r.a.createElement("div", {
                        className: i()("calendar", "svc_option", {
                            ui_freeplus: a("calendar")
                        })
                    }, n))
                },
                C = n(1985),
                N = n(7),
                A = n.n(N);

            function x(e) {
                return function(e) {
                    if (Array.isArray(e)) return T(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return T(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? T(e, t) : void 0
                    }
                }(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function T(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var R = function(e) {
                    var t = "00:00" === e || "24:00" === e ? "a HH:mm" : "a hh:mm";
                    return {
                        value: e,
                        label: l()(e, "HH:mm").format(t)
                    }
                },
                P = function(e) {
                    var t = e.endTime,
                        n = e.startTime,
                        c = e.onChangeTime;
                    l.a.locale(g.a);
                    var o = Object(u.a)().t,
                        i = Object(a.useMemo)((function() {
                            var e = A.a.range(1, 24).map((function(e) {
                                return e < 10 ? "0".concat(e, ":00") : "".concat(e, ":00")
                            })).map(R);
                            return {
                                startTimeOptions: [R("00:00")].concat(x(e)),
                                endTimeOptions: [].concat(x(e), [R("24:00")])
                            }
                        }), []),
                        s = i.startTimeOptions,
                        m = i.endTimeOptions,
                        d = function(e, t) {
                            var n = l()(e, "HH:mm"),
                                a = l()(t, "HH:mm");
                            if ("24:00" === t && (a = a.add(1, "days")), n.isSame(a, "hour") || !n.isSameOrBefore(a, "hour")) return Object(p.c)({
                                title: o("cal_time_setting_alert"),
                                onConfirm: p.c.close
                            });
                            c(e, t)
                        };
                    return r.a.createElement(r.a.Fragment, null, r.a.createElement(C.a, {
                        className: "sel_item",
                        name: "startTime",
                        value: n,
                        onChange: function(e) {
                            return d(e.target.value, t)
                        },
                        options: s
                    }), r.a.createElement("span", {
                        className: "dash"
                    }, "-"), r.a.createElement(C.a, {
                        className: "sel_item",
                        name: "entTime",
                        value: t,
                        onChange: function(e) {
                            return d(n, e.target.value)
                        },
                        options: m
                    }))
                },
                L = function(e) {
                    var t = e.id,
                        n = e.name,
                        a = e.checked,
                        c = e.onToggle,
                        o = Object(u.a)().t;
                    return r.a.createElement("div", {
                        className: "fm"
                    }, r.a.createElement("input", {
                        type: "checkbox",
                        className: "lw_toggle",
                        id: t,
                        name: n,
                        checked: a,
                        onChange: function() {
                            return c(!a)
                        }
                    }), r.a.createElement("label", {
                        htmlFor: t
                    }, o("com_select")))
                },
                D = n(1986),
                M = n(1987),
                U = function(e) {
                    var t = e.externalSharingStatus,
                        n = e.onChangeSharingStatusStatus,
                        a = Object(u.a)().t,
                        c = [{
                            value: "READ",
                            label: a("cal_view_details")
                        }, {
                            value: "READ_FREE_BUSY",
                            label: a("cal_view_freebusy")
                        }];
                    return r.a.createElement("div", {
                        className: "sub_set"
                    }, r.a.createElement("div", {
                        className: "item"
                    }, r.a.createElement("span", {
                        className: "txt"
                    }, a("cal_externalshare_scope")), r.a.createElement(C.a, {
                        className: "sel_item",
                        name: "external_sharing_display_option",
                        value: t,
                        onChange: function(e) {
                            n(e.target.value)
                        },
                        options: c
                    })), r.a.createElement("ul", {
                        className: "lw_note_list"
                    }, r.a.createElement("li", null, a("cal_externalshare_desc"))))
                },
                F = n(141),
                V = n(215),
                z = n(1694),
                H = n(1719),
                G = n(12),
                B = n.n(G);

            function K() {
                return (K = Object.assign ? Object.assign.bind() : function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var n = arguments[t];
                        for (var a in n)({}).hasOwnProperty.call(n, a) && (e[a] = n[a])
                    }
                    return e
                }).apply(null, arguments)
            }

            function $(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, c, o, i = [],
                            s = !0,
                            l = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                s = !1
                            } else
                                for (; !(s = (a = c.call(n)).done) && (i.push(a.value), i.length !== t); s = !0);
                        } catch (e) {
                            l = !0, r = e
                        } finally {
                            try {
                                if (!s && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (l) throw r
                            }
                        }
                        return i
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return q(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? q(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function q(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var X = {
                name: "",
                id: ""
            };

            function Y(e) {
                var t, n = e.name,
                    c = e.value,
                    o = e.params,
                    s = e.findDatas,
                    l = e.onBlur,
                    u = e.onChange,
                    m = e.placeholder,
                    d = e.forceUpdateFlag,
                    f = e.usePhoto,
                    b = e.resultListChildren,
                    p = $(Object(a.useState)(!1), 2),
                    y = p[0],
                    v = p[1],
                    g = $(Object(a.useState)(""), 2),
                    h = g[0],
                    j = g[1],
                    O = Object(H.j)(s, o),
                    E = O.searchedDatas,
                    _ = O.searchDatas,
                    S = O.setSearchedDatas,
                    I = Object(H.i)(E),
                    w = I.scrollRef,
                    k = I.focusedItem,
                    C = I.focusedItemIndex,
                    N = I.resetFocusItem,
                    x = I.focusNextItem,
                    T = I.focusPrevItem,
                    R = function() {
                        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : X;
                        return function() {
                            u(e), j(""), v(!1)
                        }
                    };
                return Object(a.useEffect)((function() {
                    j("")
                }), [d]), r.a.createElement("div", {
                    className: "srch_member"
                }, r.a.createElement("div", {
                    className: i()("task", {
                        is_typing: y
                    })
                }, r.a.createElement("input", {
                    type: "text",
                    name: n,
                    placeholder: m,
                    value: h,
                    onChange: function(e) {
                        c && u(X), v(!0);
                        var t = e.target.value.trim();
                        _(t), j(t), N()
                    },
                    onKeyDown: function(e) {
                        if (E.length) switch (e.keyCode) {
                            case H.d.UP:
                                T();
                                break;
                            case H.d.DOWN:
                                x();
                                break;
                            case H.d.ENTER:
                                k && (R(k)(), N())
                        }
                    },
                    onBlur: function(e) {
                        l(e), S([]), N()
                    }
                }), c && r.a.createElement("button", {
                    type: "button",
                    className: "remove",
                    onClick: function() {
                        u(null), j(""), v(!1)
                    }
                }, "제거"), !A.a.isEmpty(E) && (t = E, r.a.createElement("ul", {
                    className: "member_list",
                    ref: w
                }, t.map((function(e, t) {
                    return r.a.createElement(H.b, K({
                        key: e.id
                    }, e, {
                        usePhoto: f,
                        focus: t === C,
                        onMouseDown: R(e)
                    }))
                }))))), b)
            }

            function J(e) {
                return function(e) {
                    if (Array.isArray(e)) return Z(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || Q(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function W(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, c, o, i = [],
                            s = !0,
                            l = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                s = !1
                            } else
                                for (; !(s = (a = c.call(n)).done) && (i.push(a.value), i.length !== t); s = !0);
                        } catch (e) {
                            l = !0, r = e
                        } finally {
                            try {
                                if (!s && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (l) throw r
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
            Y.propTypes = {
                name: B.a.string.isRequired,
                params: B.a.object,
                value: B.a.oneOfType([B.a.string, B.a.number]),
                findDatas: B.a.func,
                onChange: B.a.func.isRequired,
                onBlur: B.a.func,
                placeholder: B.a.string,
                forceUpdateFlag: B.a.any,
                usePhoto: B.a.bool,
                resultListChildren: B.a.node
            }, Y.defaultProps = {
                placeholder: "",
                findDatas: H.g,
                resultListChildren: "",
                onBlur: function() {},
                renderItems: function() {
                    return ""
                },
                usePhoto: !1
            };
            var ee = {
                    excludeAdditionalUser: !0,
                    keywordTargets: ["NAME", "EMAIL"],
                    searchOnlyDomain: !0,
                    ignoreAccessLimit: !0,
                    includeNoDisplay: !0,
                    contactStatuses: ["100", "300", "400", "600"],
                    worksServices: ["calendar"],
                    kinds: ["DOMAIN_USER", "DOMAIN_ORGUNIT", "DOMAIN_GROUPS"]
                },
                te = function(e) {
                    var t, n, a;
                    return {
                        i18nName: e.i18nName,
                        id: "".concat(null !== (t = e.id) && void 0 !== t ? t : e.userId),
                        name: e.name,
                        orgUnitName: e.orgUnitName,
                        organization: null !== (n = e.organization) && void 0 !== n ? n : e.organizationName,
                        position: null !== (a = e.position) && void 0 !== a ? a : e.positionName
                    }
                },
                ne = function(e) {
                    var t = e.onClickCloseLayer,
                        n = Object(u.a)().t,
                        c = Object(v.e)().data,
                        o = c.tenantId,
                        i = c.domainId,
                        s = Object(H.h)(),
                        l = W(Object(a.useState)([]), 2),
                        m = l[0],
                        f = l[1],
                        b = function(e) {
                            return !m.some((function(t) {
                                return "".concat(t.id) === "".concat(e)
                            }))
                        },
                        p = function(e) {
                            var t = m.filter((function(t) {
                                return t.id !== e
                            }));
                            f(t)
                        };
                    return Object(a.useEffect)((function() {
                        d.a.getTeamViewExceptionUserList(o, i).then((function(e) {
                            if (200 === e.status) {
                                var t = e.data;
                                f(t)
                            }
                        })).catch((function() {
                            f([])
                        }))
                    }), []), r.a.createElement(z.a, null, r.a.createElement(V.a, {
                        className: "ly_common ly_page ly_cal_members",
                        onBlur: function() {}
                    }, r.a.createElement("h3", {
                        className: "tit"
                    }, n("cal_exception_layer_title")), r.a.createElement("div", {
                        className: "btn_box"
                    }, r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: t
                    }, n("common.cancel")), r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        onClick: function() {
                            d.a.setTeamViewExceptionUserList(o, i, m).then((function(e) {
                                200 === e.status && (Object(j.a)(n("common.alert.saveDone")), t())
                            }))
                        }
                    }, n("common.save"))), r.a.createElement("div", {
                        className: "scroller"
                    }, r.a.createElement("p", {
                        className: "txt",
                        dangerouslySetInnerHTML: {
                            __html: n("cal_exception_layer_desc")
                        }
                    }), r.a.createElement(Y, {
                        name: "",
                        params: Object.assign(Object.assign({}, ee), s),
                        onChange: function(e) {
                            if ("DOMAIN_GROUPS" === e.kind || "DOMAIN_ORGUNIT" === e.kind) {
                                var t = "DOMAIN_GROUPS" === e.kind;
                                (t ? F.f.getGroupMembers(e.id) : F.f.getAllOrgunitMembers(e.id)).then((function(e) {
                                    var n = (t ? e : e.results).reduce((function(e, n) {
                                        var a = t ? n.id : n.userId;
                                        return b(a) && e.push(te(n)), e
                                    }), []);
                                    n.length > 0 && f([].concat(J(m), J(n)))
                                })).catch((function() {}))
                            } else b(e.id) && f([].concat(J(m), [te(e)]))
                        },
                        placeholder: n("cal_member_team_search"),
                        usePhoto: !0,
                        resultListChildren: r.a.createElement("ul", {
                            className: "member_list results"
                        }, 0 === m.length ? r.a.createElement("li", {
                            className: "empty"
                        }, r.a.createElement("p", null, n("appdirectory.setting.mbr.emptytxt"))) : m.map((function(e) {
                            return r.a.createElement(H.b, Object.assign({
                                key: e.id
                            }, e, {
                                usePhoto: !1,
                                useRemove: !0,
                                onRemove: p
                            }))
                        })))
                    })), r.a.createElement("button", {
                        type: "button",
                        className: "btn_close",
                        onClick: t
                    }, n("common.close"))))
                },
                ae = function(e) {
                    var t = e.groupDomainViewStatus,
                        n = e.internalMemberViewStatus,
                        a = e.onChangeGroupDomainViewStatus,
                        o = e.onChangeInternalMemberViewStatus,
                        i = e.onClickTeamViewExceptionLayer,
                        s = Object(u.a)().t,
                        l = Object(v.e)().data.isMultiDomain,
                        m = [{
                            value: "READ",
                            label: s("cal_view_details")
                        }, {
                            value: "FREE_BUSY",
                            label: s("cal_view_freebusy")
                        }];
                    return r.a.createElement("div", {
                        className: "sub_set"
                    }, r.a.createElement("div", {
                        className: "item"
                    }, r.a.createElement("span", {
                        className: "txt"
                    }, s("cal_internal_member_view")), r.a.createElement(C.a, {
                        className: "sel_item",
                        name: "internal_member_display_option",
                        value: n,
                        onChange: function(e) {
                            o(e.target.value)
                        },
                        options: m
                    }), "READ" === n && r.a.createElement("p", {
                        className: "has_link"
                    }, r.a.createElement(c.b, {
                        className: "link",
                        onClick: Object(E.b)(i)
                    }, s("cal_exception_view")))), l && r.a.createElement("div", {
                        className: "item"
                    }, r.a.createElement("span", {
                        className: "txt"
                    }, s("cal_sibling_company_view")), r.a.createElement(C.a, {
                        className: "sel_item",
                        name: "group_domain_display_option",
                        value: t,
                        onChange: function(e) {
                            a(e.target.value)
                        },
                        options: m
                    })))
                },
                re = Object(b.c)([
                    [0, "none"],
                    [1, "month"],
                    [3, "month"],
                    [6, "month"],
                    [1, "year"],
                    [2, "year"],
                    [3, "year"],
                    [5, "year"],
                    [10, "year"]
                ], (function(e, t) {
                    switch (t) {
                        case "none":
                            return "P0Y0M";
                        case "month":
                            return "P0Y".concat(e, "M");
                        case "year":
                            return "P".concat(e, "Y0M");
                        default:
                            return
                    }
                }));

            function ce(e) {
                return function(e) {
                    if (Array.isArray(e)) return se(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || ie(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function oe(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, c, o, i = [],
                            s = !0,
                            l = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                s = !1
                            } else
                                for (; !(s = (a = c.call(n)).done) && (i.push(a.value), i.length !== t); s = !0);
                        } catch (e) {
                            l = !0, r = e
                        } finally {
                            try {
                                if (!s && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (l) throw r
                            }
                        }
                        return i
                    }
                }(e, t) || ie(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function ie(e, t) {
                if (e) {
                    if ("string" == typeof e) return se(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? se(e, t) : void 0
                }
            }

            function se(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var le = function(e, t, n, a) {
                    return new(n || (n = Promise))((function(r, c) {
                        function o(e) {
                            try {
                                s(a.next(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function i(e) {
                            try {
                                s(a.throw(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function s(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(o, i)
                        }
                        s((a = a.apply(e, t || [])).next())
                    }))
                },
                ue = function(e, t) {
                    var n = {};
                    for (var a in e) Object.prototype.hasOwnProperty.call(e, a) && t.indexOf(a) < 0 && (n[a] = e[a]);
                    if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
                        var r = 0;
                        for (a = Object.getOwnPropertySymbols(e); r < a.length; r++) t.indexOf(a[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, a[r]) && (n[a[r]] = e[a[r]])
                    }
                    return n
                },
                me = {
                    caldavSync: !1,
                    retentionPeriod: "".concat(re.year_3.value),
                    scheduleDisplayEndTime: "19:00",
                    scheduleDisplayStartTime: "08:00",
                    teamViewStatus: "",
                    tenantTeamViewStatus: "",
                    useDomainCalendar: !0,
                    useResource: !0,
                    useScheduleExport: !0,
                    useTeamView: !0,
                    useExternalSharing: !0,
                    externalSharingStatus: ""
                };
            t.default = function() {
                l.a.locale(g.a), Object(D.a)("calendar_config");
                var e = Object(u.a)().t,
                    t = Object(v.e)().data,
                    n = t.tenantId,
                    o = t.domainId,
                    s = Object(b.d)(),
                    S = Object(_.a)().isFreePlan,
                    I = oe(Object(a.useState)(me), 2),
                    N = I[0],
                    A = I[1],
                    x = oe(Object(a.useState)(!1), 2),
                    T = x[0],
                    R = x[1],
                    F = oe(Object(a.useState)([]), 1)[0],
                    V = oe(Object(a.useState)(!1), 2),
                    z = V[0],
                    H = V[1],
                    G = Object(a.useRef)(),
                    B = function(e) {
                        A((function(t) {
                            return Object.assign(Object.assign({}, t), e)
                        })), R(!0)
                    },
                    K = function() {
                        return le(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                            var t, a;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 2, d.a.getGeneralConfig(n, o);
                                    case 2:
                                        if (t = e.sent, a = t.data, 200 === t.status) {
                                            e.next = 7;
                                            break
                                        }
                                        return e.abrupt("return");
                                    case 7:
                                        G.current = a, A(Object.assign(Object.assign({}, a), {
                                            retentionPeriod: a.retentionPeriod || "".concat(re.none.value)
                                        }));
                                    case 9:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    },
                    $ = function(t) {
                        return r.a.createElement(r.a.Fragment, null, e(t ? "drive.companyfolder.opn.use" : "drive.companyfolder.opn.notuse"))
                    },
                    q = function() {
                        F.forEach((function(e) {
                            e()
                        }))
                    },
                    X = function() {
                        var t = N.retentionPeriod,
                            a = ue(N, ["retentionPeriod"]),
                            r = Object.assign(Object.assign({}, a), y.g && {
                                retentionPeriod: t
                            });
                        Object(p.c)({
                            title: e("cal_save_layer"),
                            description: e("cal_save_layer_sub"),
                            onConfirm: function() {
                                d.a.setGeneralConfig(n, o, r).then((function() {
                                    R(!1), q(), Object(j.a)(e("common.toast.saved")), p.c.close()
                                })).catch((function() {
                                    Object(p.c)({
                                        type: "alert",
                                        title: e("default.error.msg2"),
                                        onConfirm: p.c.close
                                    })
                                }))
                            },
                            onCancel: p.c.close
                        })
                    };
                return Object(a.useEffect)((function() {
                    K()
                }), []), r.a.createElement(h.c, {
                    breadcrumbs: [{
                        label: e("audit.listHeader.svc")
                    }],
                    banners: ce(S("calendar") ? [f.b.BLOCK_FREE_PLAN] : [])
                }, r.a.createElement(h.b, {
                    className: "service",
                    taskClassName: i()({
                        ui_freeplus: S("calendar")
                    }),
                    title: e("lnb.service.calendar"),
                    guide: "/adm-svccld-general-qm",
                    tabs: M.a,
                    sticky: !0,
                    onLeave: function(e) {
                        return le(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                            return regeneratorRuntime.wrap((function(t) {
                                for (;;) switch (t.prev = t.next) {
                                    case 0:
                                        if (!T) {
                                            t.next = 3;
                                            break
                                        }
                                        return t.next = 3, Object(O.a)();
                                    case 3:
                                        return t.abrupt("return", e());
                                    case 4:
                                    case "end":
                                        return t.stop()
                                }
                            }), t)
                        })))
                    },
                    task: r.a.createElement(r.a.Fragment, null, r.a.createElement("button", {
                        type: "button",
                        className: "btn_cancel",
                        onClick: function() {
                            return le(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.next = 2, Object(O.a)();
                                        case 2:
                                            K(), R(!1), q();
                                        case 5:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        },
                        disabled: !T
                    }, e("common.cancel")), r.a.createElement("button", {
                        type: "button",
                        className: "btn_save",
                        onClick: function() {
                            var t, n = Object(b.a)(N.retentionPeriod, re),
                                a = Object(b.a)((null === (t = G.current) || void 0 === t ? void 0 : t.retentionPeriod) || "", re);
                            y.g && n < a ? s({
                                dataPeriod: Object(b.b)(N.retentionPeriod, re) || "",
                                alertMsgList: [r.a.createElement(m.a, {
                                    key: "common.retentionperiod.deletealert.desc2",
                                    i18nKey: "common.retentionperiod.deletealert.desc2"
                                })],
                                checkMsg: e("calendar.general.retentionperiod.alert_check"),
                                titleMsg: e("calendar.general.retentionperiod.alert_title"),
                                handleConfirm: X
                            }) : X()
                        },
                        disabled: !T
                    }, e("common.save")))
                }, r.a.createElement(k, {
                    title: e("message.general.function.header")
                }, r.a.createElement(w, {
                    setDate: !0,
                    title: e("cal_display_time"),
                    renderSelected: function() {
                        var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
                                startTime: N.scheduleDisplayStartTime,
                                endTime: N.scheduleDisplayEndTime
                            },
                            n = function(e) {
                                return l()(e, "a h:mm").format("LT")
                            };
                        return r.a.createElement(r.a.Fragment, null, r.a.createElement("p", null, n(t.startTime), " ~ ", n(t.endTime)), r.a.createElement("p", null, "* ", e("cal_new_member_setting")))
                    },
                    value: {
                        startTime: N.scheduleDisplayStartTime,
                        endTime: N.scheduleDisplayEndTime
                    },
                    onSubmitHandler: F,
                    settingChildren: r.a.createElement(P, {
                        startTime: N.scheduleDisplayStartTime,
                        endTime: N.scheduleDisplayEndTime,
                        onChangeTime: function(e, t) {
                            B({
                                scheduleDisplayEndTime: t,
                                scheduleDisplayStartTime: e
                            })
                        }
                    })
                }), r.a.createElement(w, {
                    title: e("cal_resource_use"),
                    renderSelected: $,
                    value: N.useResource,
                    onSubmitHandler: F,
                    settingChildren: r.a.createElement(L, {
                        id: "cal2",
                        name: "cal2",
                        checked: N.useResource,
                        onToggle: function(e) {
                            B({
                                useResource: e
                            })
                        }
                    })
                }), r.a.createElement(w, {
                    title: e("cal_company_calendar_use"),
                    renderSelected: $,
                    value: N.useDomainCalendar,
                    onSubmitHandler: F,
                    settingChildren: r.a.createElement(L, {
                        id: "cal3",
                        name: "cal3",
                        checked: N.useDomainCalendar,
                        onToggle: function(e) {
                            B({
                                useDomainCalendar: e
                            })
                        }
                    })
                }), r.a.createElement(w, {
                    title: e("cal_team_view_use"),
                    renderSelected: $,
                    value: N.useTeamView,
                    onSubmitHandler: F,
                    settingChildren: r.a.createElement(r.a.Fragment, null, r.a.createElement(L, {
                        id: "cal4",
                        name: "cal4",
                        checked: N.useTeamView,
                        onToggle: function(e) {
                            B({
                                useTeamView: e
                            })
                        }
                    }), N.useTeamView && r.a.createElement(ae, {
                        groupDomainViewStatus: N.tenantTeamViewStatus,
                        internalMemberViewStatus: N.teamViewStatus,
                        onChangeGroupDomainViewStatus: function(e) {
                            B({
                                tenantTeamViewStatus: e
                            })
                        },
                        onChangeInternalMemberViewStatus: function(e) {
                            B({
                                teamViewStatus: e
                            })
                        },
                        onClickTeamViewExceptionLayer: function() {
                            H(!z)
                        }
                    }))
                }), r.a.createElement(w, {
                    title: e("cal_export_use"),
                    renderSelected: $,
                    value: N.useScheduleExport,
                    onSubmitHandler: F,
                    settingChildren: r.a.createElement(L, {
                        id: "cal5",
                        name: "cal5",
                        checked: N.useScheduleExport,
                        onToggle: function(e) {
                            B({
                                useScheduleExport: e
                            })
                        }
                    })
                }), !S("calendar") && !y.e && r.a.createElement(w, {
                    title: e("cal_externalshare_lbl"),
                    renderSelected: function(t) {
                        return r.a.createElement(r.a.Fragment, null, e(t ? "common.opn.allow" : "common.opn.notallow"))
                    },
                    value: N.useExternalSharing,
                    onSubmitHandler: F,
                    titleChildren: r.a.createElement(r.a.Fragment, null, r.a.createElement(c.c, {
                        onClick: Object(E.b)()
                    }, r.a.createElement(c.c.Message, null, r.a.createElement(m.a, {
                        i18nKey: "cal_externalshare_tooltip"
                    })))),
                    settingChildren: r.a.createElement(r.a.Fragment, null, r.a.createElement(L, {
                        id: "cal6",
                        name: "cal6",
                        checked: N.useExternalSharing,
                        onToggle: function(t) {
                            Object(p.c)({
                                type: "alert",
                                title: e(t ? "cal_externalshare_onalert_title" : "cal_externalshare_offalert_title"),
                                description: e(t ? "cal_externalshare_onalert_desc" : "cal_externalshare_offalert_desc"),
                                onCancel: p.c.close,
                                onConfirm: function() {
                                    B({
                                        useExternalSharing: t
                                    }), p.c.close()
                                }
                            })
                        }
                    }), N.useExternalSharing && r.a.createElement(U, {
                        externalSharingStatus: N.externalSharingStatus,
                        onChangeSharingStatusStatus: function(e) {
                            B({
                                externalSharingStatus: e
                            })
                        }
                    }))
                })), y.g && r.a.createElement(k, {
                    title: e("common.retentionperiod.title")
                }, r.a.createElement(w, {
                    title: e("calendar.general.retentionperiod.title"),
                    renderSelected: function(e) {
                        return Object(b.b)(e, re)
                    },
                    value: N.retentionPeriod,
                    onSubmitHandler: F,
                    settingChildren: r.a.createElement(r.a.Fragment, null, r.a.createElement(C.a, {
                        name: "calendarRetionPeriod",
                        value: N.retentionPeriod,
                        options: Object.values(re).map((function(e) {
                            return Object.assign(Object.assign({}, e), {
                                value: String(e.value)
                            })
                        })),
                        onChange: function(e) {
                            return t = e.target.value, void B({
                                retentionPeriod: t
                            });
                            var t
                        }
                    }), r.a.createElement("ul", {
                        className: "lw_note_list"
                    }, r.a.createElement("li", null, r.a.createElement(m.a, {
                        i18nKey: "calendar.general.retentionperiod.desc"
                    }))))
                })), z && r.a.createElement(ne, {
                    onClickCloseLayer: function() {
                        return H(!1)
                    }
                })))
            }
        }
    }
]);
//# sourceMappingURL=1199.eab18c2503121b6f166f.js.map