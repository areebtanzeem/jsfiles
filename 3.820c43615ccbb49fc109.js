(window.webpackJsonp = window.webpackJsonp || []).push([
    [3], {
        1737: function(e, t, r) {
            "use strict";
            var n = r(2083),
                a = r(1727),
                i = r(47);

            function o(e, t) {
                return e > t ? 1 : e < t ? -1 : 0
            }
            var u = r(42);

            function s(e) {
                switch (e) {
                    case "EXT_GROUP":
                        return "EXTERNAL_GROUP";
                    case "GROUP":
                        return "GROUP";
                    case "ORGUNIT":
                        return "TEAM";
                    default:
                        return e
                }
            }

            function c(e) {
                return (c = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function f(e) {
                return function(e) {
                    if (Array.isArray(e)) return l(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return l(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? l(e, t) : void 0
                    }
                }(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function l(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }

            function v(e, t) {
                if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
            }

            function d(e, t) {
                for (var r = 0; r < t.length; r++) {
                    var n = t[r];
                    n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, p(n.key), n)
                }
            }

            function p(e) {
                var t = function(e, t) {
                    if ("object" != c(e) || !e) return e;
                    var r = e[Symbol.toPrimitive];
                    if (void 0 !== r) {
                        var n = r.call(e, t || "default");
                        if ("object" != c(n)) return n;
                        throw new TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(e, "string");
                return "symbol" == c(t) ? t : t + ""
            }

            function m(e, t) {
                return (m = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(e, t) {
                    return e.__proto__ = t, e
                })(e, t)
            }

            function g(e) {
                var t = function() {
                    try {
                        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
                    } catch (e) {}
                    return function() {
                        return !!e
                    }()
                }();
                return function() {
                    var r, n = h(e);
                    if (t) {
                        var a = h(this).constructor;
                        r = Reflect.construct(n, arguments, a)
                    } else r = n.apply(this, arguments);
                    return b(this, r)
                }
            }

            function b(e, t) {
                if (t && ("object" == c(t) || "function" == typeof t)) return t;
                if (void 0 !== t) throw new TypeError("Derived constructors may only return object or undefined");
                return function(e) {
                    if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
                    return e
                }(e)
            }

            function h(e) {
                return (h = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(e) {
                    return e.__proto__ || Object.getPrototypeOf(e)
                })(e)
            }
            var y = function(e, t, r, n) {
                    return new(r || (r = Promise))((function(a, i) {
                        function o(e) {
                            try {
                                s(n.next(e))
                            } catch (e) {
                                i(e)
                            }
                        }

                        function u(e) {
                            try {
                                s(n.throw(e))
                            } catch (e) {
                                i(e)
                            }
                        }

                        function s(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof r ? t : new r((function(e) {
                                e(t)
                            }))).then(o, u)
                        }
                        s((n = n.apply(e, t || [])).next())
                    }))
                },
                O = function(e, t) {
                    var r = {};
                    for (var n in e) Object.prototype.hasOwnProperty.call(e, n) && t.indexOf(n) < 0 && (r[n] = e[n]);
                    if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
                        var a = 0;
                        for (n = Object.getOwnPropertySymbols(e); a < n.length; a++) t.indexOf(n[a]) < 0 && Object.prototype.propertyIsEnumerable.call(e, n[a]) && (r[n[a]] = e[n[a]])
                    }
                    return r
                },
                k = function(e) {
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
                        }), t && m(e, t)
                    }(l, e);
                    var t, r, u, c = g(l);

                    function l() {
                        return v(this, l), c.apply(this, arguments)
                    }
                    return t = l, (r = [{
                        key: "getExceptionalUsers",
                        value: function(e) {
                            var t = this;
                            return this.get("/r/v1/config/personal-folder/exceptional-users", {
                                params: Object.assign(Object.assign({
                                    pageSize: 50
                                }, i.a), e)
                            }).then((function(e) {
                                var r = e.data;
                                return y(t, void 0, void 0, regeneratorRuntime.mark((function e() {
                                    var t, n, a, i;
                                    return regeneratorRuntime.wrap((function(e) {
                                        for (;;) switch (e.prev = e.next) {
                                            case 0:
                                                if (n = null !== (t = r.items) && void 0 !== t ? t : [], a = r.nextCursor) {
                                                    e.next = 4;
                                                    break
                                                }
                                                return e.abrupt("return", r);
                                            case 4:
                                                return e.next = 6, this.getExceptionalUsers({
                                                    cursor: a
                                                });
                                            case 6:
                                                return i = e.sent, e.abrupt("return", Object.assign(Object.assign({}, r), {
                                                    items: n.concat(i.items)
                                                }));
                                            case 8:
                                            case "end":
                                                return e.stop()
                                        }
                                    }), e, this)
                                })))
                            })).catch((function() {
                                return []
                            }))
                        }
                    }, {
                        key: "getPersonalFolderStatus",
                        value: function() {
                            return this.get("/r/v1/stat/personal-folder", {
                                params: Object.assign(Object.assign({}, i.a), {
                                    serviceCd: "DRIVE_PERSONAL_FOLDER_USAGE"
                                })
                            })
                        }
                    }, {
                        key: "getUsageStat",
                        value: function(e) {
                            return this.get("/r/v1/stat/usage", {
                                params: Object.assign(Object.assign({}, e), {
                                    serviceCd: "STATS_DRIVE"
                                })
                            })
                        }
                    }, {
                        key: "getPersonalFolderConfig",
                        value: function() {
                            return this.get("/r/v1/config/personal-folder")
                        }
                    }, {
                        key: "getUsage",
                        value: function(e) {
                            return this.get("/r/v1/members/".concat(e, "/quota"))
                        }
                    }, {
                        key: "getLinkResources",
                        value: function(e) {
                            var t = this;
                            return this.get("/r/v2/links", {
                                params: e
                            }).then((function(e) {
                                var r = e.data;
                                return y(t, void 0, void 0, regeneratorRuntime.mark((function e() {
                                    var t, i, o;
                                    return regeneratorRuntime.wrap((function(e) {
                                        for (;;) switch (e.prev = e.next) {
                                            case 0:
                                                return t = r.items.map((function(e) {
                                                    return e.createUserId
                                                })), i = t.filter((function(e, t, r) {
                                                    return r.indexOf(e) === t
                                                })), e.next = 4, Object(n.b)(i, !1);
                                            case 4:
                                                return o = e.sent, e.abrupt("return", {
                                                    items: r.items.map((function(e) {
                                                        var t = o.get(e.createUserId);
                                                        return Object.assign(Object.assign({}, e), {
                                                            createUserName: (null == t ? void 0 : t.name) || "",
                                                            createUserEmail: (null == t ? void 0 : t.accountId) || ""
                                                        })
                                                    })),
                                                    nextCursor: r.nextCursor || a.b
                                                });
                                            case 6:
                                            case "end":
                                                return e.stop()
                                        }
                                    }), e)
                                })))
                            }))
                        }
                    }, {
                        key: "getLinkFile",
                        value: function(e) {
                            return this.get("/r/v2/links/".concat(e, "/file"), {
                                params: {
                                    serviceCd: "LINK"
                                }
                            })
                        }
                    }, {
                        key: "getLinkHistory",
                        value: function(e, t) {
                            return this.get("/r/v2/links/".concat(e, "/history"), {
                                params: Object.assign(Object.assign({}, t), {
                                    serviceCd: "LINK"
                                })
                            })
                        }
                    }, {
                        key: "deleteLinkFile",
                        value: function(e) {
                            return this.delete("/r/v2/links/".concat(e), {
                                params: {
                                    serviceCd: "LINK"
                                }
                            })
                        }
                    }, {
                        key: "patchLinkMember",
                        value: function(e, t) {
                            return this.patch("/r/v2/links/".concat(e), {
                                securityLinkMembers: t
                            }, {
                                params: {
                                    serviceCd: "LINK"
                                }
                            })
                        }
                    }, {
                        key: "getCollaboDrives",
                        value: function(e) {
                            return this.get("/r/v1/collabo-drives", {
                                params: e
                            })
                        }
                    }, {
                        key: "getTeamGroups",
                        value: function(e) {
                            return this.getCollaboDrives({
                                cursor: e.cursor,
                                count: e.pageSize,
                                sort: "CREATE_DATE" === e.sort ? "CREATED_TIME" : e.sort,
                                order: e.order,
                                name: e.name,
                                status: e.status,
                                collaboSpaceId: e.contactId
                            }).then((function(e) {
                                var t = e.data,
                                    r = O(e, ["data"]);
                                return Object.assign({
                                    data: {
                                        items: t.items.map((function(e) {
                                            return {
                                                tenantId: e.tenantId,
                                                domainId: e.domainId,
                                                groupId: e.collaboDriveId,
                                                contactId: e.collaboSpaceId,
                                                name: e.name,
                                                createDate: e.createdTime,
                                                type: s(e.type),
                                                usedQuota: e.quota.used,
                                                recycleQuota: e.quota.trash,
                                                useLink: e.useLink,
                                                useUploadNoti: e.sendUploadNotification
                                            }
                                        })),
                                        nextCursor: t.nextCursor,
                                        hasMore: !!t.nextCursor
                                    }
                                }, r)
                            }))
                        }
                    }, {
                        key: "getTeamGroupResource",
                        value: function(e) {
                            var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "TEAM",
                                r = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
                            return this.getTeamGroups({
                                contactId: "".concat(e),
                                type: t,
                                pageSize: 1,
                                status: r ? "ACTIVE" : "INACTIVE"
                            }).then((function(e) {
                                var t, r = e.data;
                                return (null === (t = null == r ? void 0 : r.items) || void 0 === t ? void 0 : t[0]) || {}
                            })).catch((function(e) {
                                return console.log(e), {
                                    useLink: !1
                                }
                            }))
                        }
                    }, {
                        key: "createShareDrive",
                        value: function(e) {
                            return this.post("/r/v1/share-drives", e, {
                                params: {
                                    serviceCd: "SHARE_DRIVE"
                                }
                            })
                        }
                    }, {
                        key: "setShareDrive",
                        value: function(e, t) {
                            return this.patch("/r/v1/share-drives/".concat(e), t, {
                                params: {
                                    serviceCd: "SHARE_DRIVE"
                                }
                            })
                        }
                    }, {
                        key: "deleteShareDrive",
                        value: function(e) {
                            return this.delete("/r/v1/share-drives/".concat(e, "?serviceCd=SHARE_DRIVE"))
                        }
                    }, {
                        key: "getShareDrive",
                        value: function(e) {
                            var t = this,
                                r = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
                            return this.get("/r/v1/share-drives/".concat(e)).then((function(e) {
                                var a = e.data;
                                return y(t, void 0, void 0, regeneratorRuntime.mark((function e() {
                                    var t, i, u, s, c, l, v, d, p;
                                    return regeneratorRuntime.wrap((function(e) {
                                        for (;;) switch (e.prev = e.next) {
                                            case 0:
                                                if (i = (null === (t = a.members) || void 0 === t ? void 0 : t.map((function(e) {
                                                        return Object.assign(Object.assign({}, e), {
                                                            type: e.type
                                                        })
                                                    }))) || [], u = (a.administrators || []).map((function(e) {
                                                        return {
                                                            id: e.userId,
                                                            type: "USER"
                                                        }
                                                    })), !r) {
                                                    e.next = 17;
                                                    break
                                                }
                                                return e.next = 5, Object(n.a)({
                                                    members: u,
                                                    inDomain: !1,
                                                    excludeAdditionalUser: !1
                                                });
                                            case 5:
                                                return s = e.sent, c = s.members, e.next = 9, Object(n.a)({
                                                    members: i
                                                });
                                            case 9:
                                                return l = e.sent, v = (v = l.members).filter((function(e) {
                                                    return "RESIGN" !== e.status
                                                })), d = v.filter((function(e) {
                                                    return "USER" === e.type
                                                })), p = v.filter((function(e) {
                                                    return "USER" !== e.type
                                                })), i = [].concat(f(d.sort((function(e, t) {
                                                    return o(e.name, t.name)
                                                }))), f(p.sort((function(e, t) {
                                                    return o(e.name, t.name)
                                                })))), u = c.filter((function(e) {
                                                    return "RESIGN" !== e.status
                                                })).sort((function(e, t) {
                                                    return o(e.name, t.name)
                                                })), e.abrupt("return", Object.assign(Object.assign({}, a), {
                                                    administrators: u,
                                                    members: i
                                                }));
                                            case 17:
                                                return e.abrupt("return", a);
                                            case 18:
                                            case "end":
                                                return e.stop()
                                        }
                                    }), e)
                                })))
                            }))
                        }
                    }, {
                        key: "getShareDrives",
                        value: function() {
                            var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                                t = e.excludeFields,
                                r = void 0 === t ? ["administrators", "members", "accessRestrictions"] : t,
                                n = O(e, ["excludeFields"]);
                            return this.get("/r/v1/share-drives", {
                                params: Object.assign(Object.assign({}, n), {
                                    excludeFields: r.length ? r.join(",") : void 0
                                })
                            })
                        }
                    }, {
                        key: "setSharedDrivesStatus",
                        value: function(e) {
                            return this.put("/r/v1/share-drives/".concat(e.id, "/status"), {
                                status: e.status
                            }, {
                                params: {
                                    serviceCd: "SHARE_DRIVE"
                                }
                            })
                        }
                    }, {
                        key: "getShareDriveFolderHasPermissions",
                        value: function(e) {
                            return this.post("/r/v1/share-drives/".concat(e, "/check-folder-permissions")).then((function(e) {
                                return e.data.permissionFolderExists
                            }))
                        }
                    }, {
                        key: "getGeneralConfig",
                        value: function() {
                            var e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                            return this.get("/r/v1/config", {
                                params: e ? {
                                    serviceCd: "SETTING"
                                } : {}
                            }).then((function(e) {
                                return e.data
                            }))
                        }
                    }, {
                        key: "setGeneralConfig",
                        value: function(e) {
                            return this.patch("/r/v1/config", e, {
                                params: {
                                    serviceCd: "SETTING"
                                }
                            })
                        }
                    }, {
                        key: "getFolderConfig",
                        value: function() {
                            return y(this, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.abrupt("return", this.get("/r/v1/config/group", {
                                                params: {
                                                    serviceCd: "MESSAGE_CONFIG"
                                                }
                                            }).then((function(e) {
                                                var t = e.data;
                                                return Object.assign(Object.assign({}, t), {
                                                    useGeneralLink: t.usePublicLink || t.usePasswordLink,
                                                    useLink: t.useOfficeLink || t.usePublicLink || t.useSecurityLink
                                                })
                                            })));
                                        case 1:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e, this)
                            })))
                        }
                    }, {
                        key: "setFolderConfig",
                        value: function(e) {
                            return this.patch("/r/v1/config/group", e, {
                                params: {
                                    serviceCd: "MESSAGE_CONFIG"
                                }
                            })
                        }
                    }, {
                        key: "enableMailLink",
                        value: function() {
                            return this.post("/r/v1/mail-link/enable")
                        }
                    }]) && d(t.prototype, r), u && d(t, u), Object.defineProperty(t, "prototype", {
                        writable: !1
                    }), l
                }(u.a);
            k.servicePath = "/drive";
            var w = new k;
            t.a = w
        },
        2083: function(e, t, r) {
            "use strict";
            r.d(t, "b", (function() {
                return l
            }));
            var n = r(141);

            function a(e) {
                return function(e) {
                    if (Array.isArray(e)) return i(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return i(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? i(e, t) : void 0
                    }
                }(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function i(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var o = function(e, t, r, n) {
                return new(r || (r = Promise))((function(a, i) {
                    function o(e) {
                        try {
                            s(n.next(e))
                        } catch (e) {
                            i(e)
                        }
                    }

                    function u(e) {
                        try {
                            s(n.throw(e))
                        } catch (e) {
                            i(e)
                        }
                    }

                    function s(e) {
                        var t;
                        e.done ? a(e.value) : (t = e.value, t instanceof r ? t : new r((function(e) {
                            e(t)
                        }))).then(o, u)
                    }
                    s((n = n.apply(e, t || [])).next())
                }))
            };

            function u(e) {
                for (var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100, r = [], n = e.length, a = Math.floor(n / t) + (Math.floor(n % t) > 0 ? 1 : 0), i = 0; i < a; i++) r.push(e.splice(0, t));
                return r
            }

            function s(e, t) {
                return o(this, void 0, void 0, regeneratorRuntime.mark((function r() {
                    var a, i, o;
                    return regeneratorRuntime.wrap((function(r) {
                        for (;;) switch (r.prev = r.next) {
                            case 0:
                                if (a = e.pop()) {
                                    r.next = 3;
                                    break
                                }
                                return r.abrupt("return", []);
                            case 3:
                                return r.next = 5, s(e, t);
                            case 5:
                                return i = r.sent, r.next = 8, n.f.getOrgunitsInfo({
                                    orgUnitIds: a,
                                    searchOnlyDomain: t
                                });
                            case 8:
                                return o = r.sent, r.abrupt("return", i.concat(o));
                            case 10:
                            case "end":
                                return r.stop()
                        }
                    }), r)
                })))
            }

            function c(e) {
                var t = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
                return o(this, void 0, void 0, regeneratorRuntime.mark((function r() {
                    var n, i;
                    return regeneratorRuntime.wrap((function(r) {
                        for (;;) switch (r.prev = r.next) {
                            case 0:
                                if (n = new Map, e.length) {
                                    r.next = 3;
                                    break
                                }
                                return r.abrupt("return", n);
                            case 3:
                                return i = u(a(e)), r.next = 6, s(i, t);
                            case 6:
                                return r.sent.forEach((function(e) {
                                    var t = "".concat(e.id);
                                    n.set(t, Object.assign(Object.assign({}, e), {
                                        id: t
                                    }))
                                })), r.abrupt("return", n);
                            case 9:
                            case "end":
                                return r.stop()
                        }
                    }), r)
                })))
            }

            function f(e, t, r, a, i) {
                return o(this, void 0, void 0, regeneratorRuntime.mark((function o() {
                    var u, s, c;
                    return regeneratorRuntime.wrap((function(o) {
                        for (;;) switch (o.prev = o.next) {
                            case 0:
                                if (u = e.pop()) {
                                    o.next = 3;
                                    break
                                }
                                return o.abrupt("return", []);
                            case 3:
                                return o.next = 5, f(e, t, r, a, i);
                            case 5:
                                return s = o.sent, o.next = 8, n.f.getUsersInfo({
                                    userIds: u,
                                    searchOnlyDomain: t,
                                    excludeAdditionalUser: r,
                                    excludeResignedUser: a,
                                    excludeAwaitingUser: i
                                });
                            case 8:
                                return c = o.sent, o.abrupt("return", s.concat(c));
                            case 10:
                            case "end":
                                return o.stop()
                        }
                    }), o)
                })))
            }

            function l(e) {
                var t = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
                    r = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
                    n = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
                    i = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
                return o(this, void 0, void 0, regeneratorRuntime.mark((function o() {
                    var s, c;
                    return regeneratorRuntime.wrap((function(o) {
                        for (;;) switch (o.prev = o.next) {
                            case 0:
                                if (s = new Map, e.length) {
                                    o.next = 3;
                                    break
                                }
                                return o.abrupt("return", s);
                            case 3:
                                return c = u(a(e)), o.next = 6, f(c, t, r, n, i);
                            case 6:
                                return o.sent.forEach((function(e) {
                                    var t = "".concat(e.id);
                                    s.set(t, Object.assign(Object.assign({}, e), {
                                        id: t
                                    }))
                                })), o.abrupt("return", s);
                            case 9:
                            case "end":
                                return o.stop()
                        }
                    }), o)
                })))
            }

            function v(e, t) {
                return o(this, void 0, void 0, regeneratorRuntime.mark((function r() {
                    var a, i, o;
                    return regeneratorRuntime.wrap((function(r) {
                        for (;;) switch (r.prev = r.next) {
                            case 0:
                                if (a = e.pop()) {
                                    r.next = 3;
                                    break
                                }
                                return r.abrupt("return", []);
                            case 3:
                                return r.next = 5, v(e, t);
                            case 5:
                                return i = r.sent, r.next = 8, n.f.getGroupsInfo({
                                    groupIds: a,
                                    searchOnlyDomain: t
                                });
                            case 8:
                                return o = r.sent, r.abrupt("return", i.concat(o));
                            case 10:
                            case "end":
                                return r.stop()
                        }
                    }), r)
                })))
            }

            function d(e) {
                var t = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
                return o(this, void 0, void 0, regeneratorRuntime.mark((function r() {
                    var n, i;
                    return regeneratorRuntime.wrap((function(r) {
                        for (;;) switch (r.prev = r.next) {
                            case 0:
                                if (n = new Map, e.length) {
                                    r.next = 3;
                                    break
                                }
                                return r.abrupt("return", n);
                            case 3:
                                return i = u(a(e)), r.next = 6, v(i, t);
                            case 6:
                                return r.sent.forEach((function(e) {
                                    var t = "".concat(e.id);
                                    n.set(t, Object.assign(Object.assign({}, e), {
                                        id: t
                                    }))
                                })), r.abrupt("return", n);
                            case 9:
                            case "end":
                                return r.stop()
                        }
                    }), r)
                })))
            }
            t.a = function(e) {
                var t = e.members,
                    r = e.inDomain,
                    n = void 0 === r || r,
                    a = e.excludeAdditionalUser,
                    i = void 0 === a || a,
                    u = e.excludeResignedUser,
                    s = void 0 !== u && u,
                    f = e.excludeAwaitingUser,
                    v = void 0 === f || f;
                return o(this, void 0, void 0, regeneratorRuntime.mark((function e() {
                    var r, a, o, u, f, p, m;
                    return regeneratorRuntime.wrap((function(e) {
                        for (;;) switch (e.prev = e.next) {
                            case 0:
                                return r = t.filter((function(e) {
                                    return "USER" === e.type
                                })).map((function(e) {
                                    return e.id
                                })), a = t.filter((function(e) {
                                    return "GROUP" === e.type
                                })).map((function(e) {
                                    return e.id
                                })), o = t.filter((function(e) {
                                    return "ORGUNIT" === e.type
                                })).map((function(e) {
                                    return e.id
                                })), e.next = 5, l(r, n, i, s, v);
                            case 5:
                                return u = e.sent, e.next = 8, d(a, n);
                            case 8:
                                return f = e.sent, e.next = 11, c(o, n);
                            case 11:
                                return p = e.sent, m = t.map((function(e) {
                                    var t;
                                    switch (e.type) {
                                        case "USER":
                                            t = u.get(e.id);
                                            break;
                                        case "GROUP":
                                            t = f.get(e.id);
                                            break;
                                        default:
                                            t = p.get(e.id)
                                    }
                                    return t ? Object.assign(Object.assign({}, e), t) : Object.assign(Object.assign({}, e), {
                                        status: "RESIGN"
                                    })
                                })), e.abrupt("return", {
                                    members: m,
                                    usersMap: u,
                                    groupsMap: f,
                                    teamsMap: p
                                });
                            case 14:
                            case "end":
                                return e.stop()
                        }
                    }), e)
                })))
            }
        }
    }
]);
//# sourceMappingURL=3.820c43615ccbb49fc109.js.map