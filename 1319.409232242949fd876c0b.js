(window.webpackJsonp = window.webpackJsonp || []).push([
    [1319], {
        2663: function(e, a, t) {
            "use strict";
            t.r(a), t.d(a, "default", (function() {
                return U
            }));
            var l = t(0),
                n = t.n(l),
                r = t(214),
                i = t(21),
                s = t.n(i),
                c = t(7),
                o = t.n(c),
                m = t(140),
                d = t(139),
                u = t(143),
                g = t(1728),
                E = t(1699),
                b = t(1715),
                f = t(44),
                y = t(6),
                v = t(1713),
                p = t(15),
                h = t(1711),
                I = t(1693),
                O = t(1726),
                N = t(2014),
                w = t(1725),
                j = t(1721),
                _ = t(1729),
                L = t(1692),
                C = t(1717),
                k = y.a.AUDIT_URL,
                M = "".concat(k, "/audit/watch/monitoring/api/message/receiverInfoList"),
                A = function() {
                    var e = Object(d.a)().t,
                        a = Object(I.g)().state;
                    return n.a.createElement(I.d, {
                        className: "audit",
                        title: e("audit.lbl.detail"),
                        titleTask: a.hashKey && n.a.createElement("button", {
                            type: "button",
                            className: "btn_download",
                            onClick: function() {
                                Object(C.a)({
                                    url: M,
                                    method: "get",
                                    params: {
                                        hashKey: a.hashKey
                                    }
                                })
                            }
                        }, e("common.receiverList.downloadAll"))
                    }, n.a.createElement("h4", {
                        className: "sub_title"
                    }, e("audit.log.message.detail.messageInfo")), n.a.createElement("div", {
                        className: "detail_info"
                    }, !y.e && n.a.createElement("strong", {
                        className: "tit"
                    }, a.message), n.a.createElement("dl", null, n.a.createElement("dt", null, e("audit.log.message.label.sender")), n.a.createElement("dd", null, n.a.createElement("span", {
                        className: "name"
                    }, a.senderName), a.senderEmail && n.a.createElement("span", {
                        className: "email"
                    }, a.senderEmail)), n.a.createElement("dt", null, e("audit.log.message.detail.senderip")), n.a.createElement("dd", null, a.senderIp), n.a.createElement("dt", null, e("audit.log.message.detail.client")), n.a.createElement("dd", null, a.senderUserAgent), n.a.createElement("dt", null, e("audit.log.message.detail.date")), n.a.createElement("dd", null, a.date), n.a.createElement("dt", null, e("audit.log.message.label.roomId")), n.a.createElement("dd", null, a.roomId), n.a.createElement("dt", null, n.a.createElement(L.a, {
                        i18nKey: "audit.message.detail.roomtype.lbl"
                    })), n.a.createElement("dd", null, a.channelType), !y.e && n.a.createElement(n.a.Fragment, null, n.a.createElement("dt", null, n.a.createElement(L.a, {
                        i18nKey: "audit.log.call.detail.URL_br"
                    })), n.a.createElement("dd", null, a.url)))), n.a.createElement("h4", {
                        className: "sub_title"
                    }, e("audit.log.message.detail.receiverList")), n.a.createElement("div", {
                        className: "lw_table tb_cols_detail"
                    }, n.a.createElement("div", {
                        className: "lw_tr thead"
                    }, n.a.createElement("div", {
                        className: "lw_th receiver"
                    }, e("audit.log.message.label.receiver"))), n.a.createElement("div", {
                        className: "tbody"
                    }, a.receiverInfoList.map((function(e) {
                        return n.a.createElement("div", {
                            className: "lw_tr",
                            key: e.receiverId
                        }, n.a.createElement("div", {
                            className: "lw_td receiver"
                        }, e.receiverName, e.receiverEmail && n.a.createElement("span", {
                            className: "email"
                        }, e.receiverEmail)))
                    })))))
                };

            function S(e) {
                return function(e) {
                    if (Array.isArray(e)) return R(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || x(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function T(e, a) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, a) {
                    var t = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != t) {
                        var l, n, r, i, s = [],
                            c = !0,
                            o = !1;
                        try {
                            if (r = (t = t.call(e)).next, 0 === a) {
                                if (Object(t) !== t) return;
                                c = !1
                            } else
                                for (; !(c = (l = r.call(t)).done) && (s.push(l.value), s.length !== a); c = !0);
                        } catch (e) {
                            o = !0, n = e
                        } finally {
                            try {
                                if (!c && null != t.return && (i = t.return(), Object(i) !== i)) return
                            } finally {
                                if (o) throw n
                            }
                        }
                        return s
                    }
                }(e, a) || x(e, a) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function x(e, a) {
                if (e) {
                    if ("string" == typeof e) return R(e, a);
                    var t = {}.toString.call(e).slice(8, -1);
                    return "Object" === t && e.constructor && (t = e.constructor.name), "Map" === t || "Set" === t ? Array.from(e) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? R(e, a) : void 0
                }
            }

            function R(e, a) {
                (null == a || a > e.length) && (a = e.length);
                for (var t = 0, l = Array(a); t < a; t++) l[t] = e[t];
                return l
            }
            var V = function(e, a, t, l) {
                    return new(t || (t = Promise))((function(n, r) {
                        function i(e) {
                            try {
                                c(l.next(e))
                            } catch (e) {
                                r(e)
                            }
                        }

                        function s(e) {
                            try {
                                c(l.throw(e))
                            } catch (e) {
                                r(e)
                            }
                        }

                        function c(e) {
                            var a;
                            e.done ? n(e.value) : (a = e.value, a instanceof t ? a : new t((function(e) {
                                e(a)
                            }))).then(i, s)
                        }
                        c((l = l.apply(e, a || [])).next())
                    }))
                },
                F = function(e) {
                    var a = T(e.receiverInfoList, 1)[0],
                        t = e.sender;
                    return Object.assign(Object.assign(Object.assign(Object.assign({
                        id: e.uniqueId,
                        message: e.message,
                        roomId: e.roomId,
                        url: e.link || e.callLink,
                        date: e.date,
                        hashKey: e.hashKey,
                        channelType: e.channelType
                    }, Object(N.a)(t)), {
                        senderIp: t.senderIp,
                        senderUserAgent: t.senderUserAgent
                    }), Object(N.a)(a)), {
                        receiverCount: e.receiverCount,
                        receiverInfoList: e.receiverInfoList.map((function(e) {
                            return Object.assign(Object.assign({}, e), Object(N.a)(e))
                        }))
                    })
                };

            function H() {
                var e, a, t = this,
                    l = Object(d.a)().t,
                    i = Object(p.e)().data.services,
                    c = Object(I.f)(),
                    b = Object(h.f)(),
                    N = Object(j.d)(),
                    L = N.ready,
                    C = N.data,
                    k = N.error,
                    M = N.queryParams,
                    T = N.handleSubmitSearchForm,
                    x = N.searched,
                    R = N.initialQueryParams,
                    F = N.searchDetailOpened,
                    H = N.getClickedItem,
                    U = N.validateSearchForm,
                    z = N.handleErrorSearchForm,
                    K = N.listRef,
                    q = N.isFreePlan,
                    D = C && 0 === C.logItems.length,
                    P = null !== (a = null === (e = b.find((function(e) {
                        return e.id === h.a.MONITORING_MESSAGE_CONTENT
                    }))) || void 0 === e ? void 0 : e.name) && void 0 !== a ? a : "";
                return n.a.createElement(I.c, {
                    breadcrumbs: [{
                        label: l("audit.mon.outLog.contHeader.title")
                    }],
                    banners: [E.b.MONITORING_MESSAGE_CONTENT_CHANGE].concat(S(q ? [E.b.BLOCK_FREE_PLAN] : []))
                }, n.a.createElement(I.b, {
                    className: s()("audit", "fix_layout", {
                        ui_freeplus: q
                    }),
                    title: P,
                    guide: "/adm-mtmc-qm",
                    warnningRibbon: l("audit.policy.guidemessage"),
                    headless: F,
                    task: !q && n.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: function() {
                            var e = Object.assign(Object.assign({}, M), {
                                    reserveFileName: "message-contents_".concat(m.DateTime.local().toFormat("yyyyLLdd_HHmm"))
                                }),
                                a = g.e.requestLogDownload(e);
                            o.a.isEmpty(null == a ? void 0 : a.data) && Object(f.c)({
                                type: "confirm",
                                title: l("mon.msgcontent.download_alert_confirm"),
                                onConfirm: f.c.close
                            })
                        },
                        disabled: D || !x
                    }, l("audit.btn.downloadLogs"))
                }, L && n.a.createElement(n.a.Fragment, null, n.a.createElement(r.s, null, n.a.createElement(v.b, {
                    initialValues: R,
                    validate: function(e) {
                        var a;
                        return 1 === (null === (a = null == e ? void 0 : e.query) || void 0 === a ? void 0 : a.length) ? {
                            type: "INVALID_QUERY"
                        } : U(e)
                    },
                    onError: function(e, a, t, n) {
                        if ("INVALID_QUERY" === e.type) return Object(f.c)({
                            type: "alert",
                            title: l("audit.log.message.alert.query_length"),
                            onConfirm: f.c.close
                        });
                        z(e, a, t, n)
                    },
                    onSubmit: T
                }, n.a.createElement(w.d, null, n.a.createElement(r.o.Item, {
                    label: l("audit.listHeader.sender")
                }, n.a.createElement(v.a, {
                    type: w.f,
                    name: "sender",
                    initialValue: ""
                })), n.a.createElement(r.o.Item, {
                    label: l("audit.listHeader.receiver")
                }, n.a.createElement(v.a, {
                    type: w.f,
                    name: "receiver",
                    initialValue: ""
                })), n.a.createElement(r.o.Item, {
                    label: l("audit.log.message.label.botMessage")
                }, n.a.createElement(v.a, {
                    type: w.e,
                    name: "botLinkMsg",
                    options: [{
                        id: "E",
                        label: l("audit.log.message.botMessage.exclude")
                    }, {
                        id: "I",
                        label: l("audit.log.message.botMessage.include")
                    }, {
                        id: "O",
                        label: l("audit.log.message.botMessage.only")
                    }],
                    initialValue: "E"
                })), !y.e && n.a.createElement(r.o.Item, {
                    label: l("audit.log.message.lbl.message")
                }, n.a.createElement(v.a, {
                    type: r.j,
                    name: "query",
                    maxLength: 100,
                    initialValue: ""
                })), n.a.createElement(r.o.Item, {
                    label: l("audit.log.message.lbl.roomId")
                }, n.a.createElement(v.a, {
                    type: r.j,
                    name: "rid",
                    initialValue: ""
                })), !y.e && n.a.createElement(r.o.Item, {
                    label: l("audit.log.call.detail.URL")
                }, n.a.createElement(v.a, {
                    type: r.j,
                    name: "callLink",
                    initialValue: "",
                    placeholder: "https://",
                    getFilteredValue: O.i
                })), i.has("roger") && n.a.createElement(r.o.Item, {
                    label: l("audit.log.message.label.rogerMessage")
                }, n.a.createElement(v.a, {
                    type: w.e,
                    name: "rogerMsg",
                    options: [{
                        id: "E",
                        label: l("audit.log.message.rogerMessage.exclude")
                    }, {
                        id: "I",
                        label: l("audit.log.message.rogerMessage.include")
                    }, {
                        id: "O",
                        label: l("audit.log.message.rogerMessage.only")
                    }],
                    initialValue: "E"
                })), i.has("cstalk") && n.a.createElement(r.o.Item, {
                    label: l("audit.log.message.label.cstalkMessage")
                }, n.a.createElement(v.a, {
                    type: w.e,
                    name: "cxTalkMsg",
                    options: [{
                        id: "E",
                        label: l("audit.log.message.cstalkMessage.exclude")
                    }, {
                        id: "I",
                        label: l("audit.log.message.cstalkMessage.include")
                    }, {
                        id: "O",
                        label: l("audit.log.message.cstalkMessage.only")
                    }],
                    initialValue: "E"
                })))), n.a.createElement(r.s.Head, null, n.a.createElement(r.s.Row, null, n.a.createElement(r.s.Cell, null, y.e ? l("audit.lbl.detail") : l("audit.log.message.lbl.message")), n.a.createElement(r.s.Cell, {
                    size: "xlarge"
                }, l("audit.listHeader.sender")), n.a.createElement(r.s.Cell, {
                    size: "xlarge"
                }, l("audit.listHeader.receiver")), n.a.createElement(r.s.Cell, {
                    size: "medium"
                }, l("audit.listHeader.date")), n.a.createElement(r.s.Cell, {
                    size: "medium"
                }, l("audit.log.message.lbl.roomId")))), !x && n.a.createElement(r.h, {
                    icon: "search",
                    title: l("audit.log.message.doSearch.tit"),
                    desc: l("audit.log.message.doSearch.desc")
                }, n.a.createElement(r.d, {
                    label: l("audit.list.noResult.button"),
                    onClick: function() {
                        T(Object.assign(Object.assign(Object.assign({}, R), {
                            botLinkMsg: "E"
                        }), i.has("roger") ? {
                            rogerMsg: "E"
                        } : {}))
                    },
                    size: "medium"
                })), k && n.a.createElement(_.d, null), x && D && n.a.createElement(_.c, null), x && C && C.logItems.length > 0 && n.a.createElement(r.s.Body, {
                    ref: K
                }, null == C ? void 0 : C.logItems.map((function(e) {
                    return n.a.createElement(r.s.Row, {
                        key: e.id
                    }, n.a.createElement(r.s.Cell, null, n.a.createElement(r.b, {
                        className: "ellipsis bold",
                        onClick: function() {
                            var a;
                            a = e.id, V(t, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.next = 2, u.b.checkSessionId();
                                        case 2:
                                            c.push("#detail/".concat(a), H(a));
                                        case 3:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        }
                    }, y.e ? l("audit.lbl.detail") : e.message)), n.a.createElement(r.s.Cell, {
                        size: "xlarge",
                        cellTitle: l("audit.log.message.label.sender")
                    }, n.a.createElement(_.e, {
                        name: e.senderName,
                        email: e.senderEmail,
                        newLine: !0
                    })), n.a.createElement(r.s.Cell, {
                        size: "xlarge",
                        cellTitle: l("audit.log.message.label.receiver")
                    }, n.a.createElement(_.e, {
                        name: e.receiverCount > 1 ? l("audit.lbl.count", {
                            n: e.receiverCount
                        }) : e.receiverName,
                        email: e.receiverEmail,
                        newLine: !0
                    })), n.a.createElement(r.s.Cell, {
                        size: "medium",
                        cellTitle: l("audit.log.message.detail.date")
                    }, n.a.createElement("span", null, n.a.createElement(_.a, {
                        date: e.date
                    }))), n.a.createElement(r.s.Cell, {
                        size: "medium",
                        pcOnly: !0
                    }, n.a.createElement("span", null, e.roomId)))
                })))), x && n.a.createElement(j.a, null))), n.a.createElement(I.e, {
                    hash: "#detail/:id"
                }, n.a.createElement(A, null)))
            }

            function U() {
                return n.a.createElement(b.c, null, n.a.createElement(j.b, {
                    serviceCode: "message-contents",
                    logToItem: F,
                    serviceAPI: function(e) {
                        return g.e.getLogs(e)
                    },
                    initialLoad: !1
                }, n.a.createElement(H, null)))
            }
        }
    }
]);
//# sourceMappingURL=1319.409232242949fd876c0b.js.map