(window.webpackJsonp = window.webpackJsonp || []).push([
    [1288], {
        2157: function(e, a, t) {
            "use strict";
            var l = t(0),
                n = t.n(l),
                r = t(1691);
            a.a = [{
                label: n.a.createElement(r.a, null, (function(e) {
                    return e("audit.message.sendreceive.tabtit")
                })),
                link: "/audit/message/sent-received"
            }, {
                label: n.a.createElement(r.a, null, (function(e) {
                    return e("audit.message.entranceexit.tabtit")
                })),
                link: "/audit/message/join-exit"
            }]
        },
        2662: function(e, a, t) {
            "use strict";
            t.r(a), t.d(a, "default", (function() {
                return S
            }));
            var l = t(0),
                n = t.n(l),
                r = t(214),
                i = t(139),
                s = t(143),
                c = t(1699),
                o = t(1715),
                m = t(44),
                d = t(6),
                u = t(1713),
                g = t(15),
                E = t(1711),
                b = t(1693),
                f = t(1726),
                v = t(2014),
                h = t(1725),
                p = t(1721),
                y = t(1729),
                I = t(1692),
                w = t(1717),
                O = function(e, a, t, l) {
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
                j = d.a.AUDIT_URL,
                k = "".concat(j, "/audit/watch/log/api/message/receiverInfoList"),
                N = function() {
                    var e = Object(i.a)().t,
                        a = Object(b.g)().state;
                    return n.a.createElement(b.d, {
                        className: "audit",
                        title: e("audit.lbl.detail"),
                        titleTask: a.hashKey && n.a.createElement("button", {
                            type: "button",
                            className: "btn_download",
                            onClick: function() {
                                return O(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                    return regeneratorRuntime.wrap((function(e) {
                                        for (;;) switch (e.prev = e.next) {
                                            case 0:
                                                return e.next = 2, s.b.checkSessionId();
                                            case 2:
                                                Object(w.a)({
                                                    url: k,
                                                    method: "get",
                                                    params: {
                                                        hashKey: a.hashKey
                                                    }
                                                });
                                            case 3:
                                            case "end":
                                                return e.stop()
                                        }
                                    }), e)
                                })))
                            }
                        }, e("common.receiverList.downloadAll"))
                    }, n.a.createElement("h4", {
                        className: "sub_title"
                    }, e("audit.log.message.detail.messageInfo")), n.a.createElement("div", {
                        className: "detail_info"
                    }, !d.e && n.a.createElement("strong", {
                        className: "tit"
                    }, a.message), n.a.createElement("dl", null, n.a.createElement("dt", null, e("audit.log.message.label.sender")), n.a.createElement("dd", null, n.a.createElement("span", {
                        className: "name"
                    }, a.senderName), a.senderEmail && n.a.createElement("span", {
                        className: "email"
                    }, a.senderEmail)), n.a.createElement("dt", null, e("audit.log.message.detail.senderip")), n.a.createElement("dd", null, a.senderIp), n.a.createElement("dt", null, e("audit.log.message.detail.client")), n.a.createElement("dd", null, a.senderUserAgent), n.a.createElement("dt", null, e("audit.log.message.detail.date")), n.a.createElement("dd", null, a.date), n.a.createElement("dt", null, e("audit.log.message.label.roomId")), n.a.createElement("dd", null, a.roomId), n.a.createElement("dt", null, n.a.createElement(I.a, {
                        i18nKey: "audit.message.detail.roomtype.lbl"
                    })), n.a.createElement("dd", null, a.channelType), !d.e && n.a.createElement(n.a.Fragment, null, n.a.createElement("dt", null, n.a.createElement(I.a, {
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
                },
                C = t(2157);

            function L(e, a) {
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
                }(e, a) || function(e, a) {
                    if (e) {
                        if ("string" == typeof e) return _(e, a);
                        var t = {}.toString.call(e).slice(8, -1);
                        return "Object" === t && e.constructor && (t = e.constructor.name), "Map" === t || "Set" === t ? Array.from(e) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _(e, a) : void 0
                    }
                }(e, a) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function _(e, a) {
                (null == a || a > e.length) && (a = e.length);
                for (var t = 0, l = Array(a); t < a; t++) l[t] = e[t];
                return l
            }
            var x = function(e, a, t, l) {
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
                M = function(e) {
                    var a = L(e.receiverInfoList, 1)[0],
                        t = e.sender;
                    return Object.assign(Object.assign(Object.assign(Object.assign({
                        id: e.uniqueId,
                        message: e.message,
                        roomId: e.roomId,
                        url: e.link || e.callLink,
                        date: e.date,
                        hashKey: e.hashKey,
                        channelType: e.channelType
                    }, Object(v.a)(t)), {
                        senderIp: t.senderIp,
                        senderUserAgent: t.senderUserAgent
                    }), Object(v.a)(a)), {
                        receiverCount: e.receiverCount,
                        receiverInfoList: e.receiverInfoList.map((function(e) {
                            return Object.assign(Object.assign({}, e), Object(v.a)(e))
                        }))
                    })
                };

            function A() {
                var e, a, t = this,
                    l = Object(i.a)().t,
                    o = Object(g.e)().data.services,
                    v = Object(b.f)(),
                    I = Object(E.f)(),
                    w = Object(p.d)(),
                    O = w.ready,
                    j = w.openDownloadLayer,
                    k = w.data,
                    L = w.error,
                    _ = w.handleSubmitSearchForm,
                    M = w.searched,
                    A = w.initialQueryParams,
                    S = w.searchDetailOpened,
                    T = w.getClickedItem,
                    R = w.validateSearchForm,
                    U = w.handleErrorSearchForm,
                    V = w.listRef,
                    z = w.isFreePlan,
                    D = k && 0 === k.logItems.length,
                    F = null !== (a = null === (e = I.find((function(e) {
                        return e.id === E.a.AUDIT_MESSAGE
                    }))) || void 0 === e ? void 0 : e.name) && void 0 !== a ? a : "";
                return n.a.createElement(b.c, {
                    breadcrumbs: [{
                        label: l("gnb.audit")
                    }],
                    banners: [c.b.AUDIT_MESSAGE_CONTENT_CHANGE]
                }, n.a.createElement(b.b, {
                    className: "audit fix_layout",
                    title: F,
                    guide: "/adm-adms-qm",
                    warnningRibbon: l("audit.policy.guidemessage"),
                    headless: S,
                    task: n.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: function() {
                            j()
                        },
                        disabled: D || !M || z
                    }, l("audit.btn.downloadLogs")),
                    tabs: C.a
                }, O && n.a.createElement(n.a.Fragment, null, n.a.createElement(r.s, null, n.a.createElement(u.b, {
                    initialValues: A,
                    validate: function(e) {
                        var a;
                        return 1 === (null === (a = null == e ? void 0 : e.query) || void 0 === a ? void 0 : a.length) ? {
                            type: "INVALID_QUERY"
                        } : R(e)
                    },
                    onError: function(e, a, t, n) {
                        if ("INVALID_QUERY" === e.type) return Object(m.c)({
                            type: "alert",
                            title: l("audit.log.message.alert.query_length"),
                            onConfirm: m.c.close
                        });
                        U(e, a, t, n)
                    },
                    onSubmit: _
                }, n.a.createElement(h.d, null, n.a.createElement(r.o.Item, {
                    label: l("audit.listHeader.sender")
                }, n.a.createElement(u.a, {
                    type: h.f,
                    name: "sender",
                    initialValue: ""
                })), n.a.createElement(r.o.Item, {
                    label: l("audit.listHeader.receiver")
                }, n.a.createElement(u.a, {
                    type: h.f,
                    name: "receiver",
                    initialValue: ""
                })), n.a.createElement(r.o.Item, {
                    label: l("audit.log.message.label.botMessage")
                }, n.a.createElement(u.a, {
                    type: h.e,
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
                })), !d.e && n.a.createElement(r.o.Item, {
                    label: l("audit.log.message.lbl.message")
                }, n.a.createElement(u.a, {
                    type: r.j,
                    name: "query",
                    maxLength: 100,
                    initialValue: ""
                })), n.a.createElement(r.o.Item, {
                    label: l("audit.log.message.lbl.roomId")
                }, n.a.createElement(u.a, {
                    type: r.j,
                    name: "rid",
                    initialValue: ""
                })), !d.e && n.a.createElement(r.o.Item, {
                    label: l("audit.log.call.detail.URL")
                }, n.a.createElement(u.a, {
                    type: r.j,
                    name: "callLink",
                    initialValue: "",
                    placeholder: "https://",
                    getFilteredValue: f.i
                })), o.has("roger") && n.a.createElement(r.o.Item, {
                    label: l("audit.log.message.label.rogerMessage")
                }, n.a.createElement(u.a, {
                    type: h.e,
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
                })), o.has("cstalk") && n.a.createElement(r.o.Item, {
                    label: l("audit.log.message.label.cstalkMessage")
                }, n.a.createElement(u.a, {
                    type: h.e,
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
                })))), n.a.createElement(r.s.Head, null, n.a.createElement(r.s.Row, null, n.a.createElement(r.s.Cell, null, d.e ? l("audit.lbl.detail") : l("audit.log.message.lbl.message")), n.a.createElement(r.s.Cell, {
                    size: "xlarge"
                }, l("audit.listHeader.sender")), n.a.createElement(r.s.Cell, {
                    size: "xlarge"
                }, l("audit.listHeader.receiver")), n.a.createElement(r.s.Cell, {
                    size: "medium"
                }, l("audit.listHeader.date")), n.a.createElement(r.s.Cell, {
                    size: "medium"
                }, l("audit.log.message.lbl.roomId")))), !M && n.a.createElement(r.h, {
                    icon: "search",
                    title: l("audit.log.message.doSearch.tit"),
                    desc: l("audit.log.message.doSearch.desc")
                }, n.a.createElement(r.d, {
                    label: l("audit.list.noResult.button"),
                    onClick: function() {
                        _(Object.assign(Object.assign(Object.assign({}, A), {
                            botLinkMsg: "E"
                        }), o.has("roger") ? {
                            rogerMsg: "E"
                        } : {}))
                    },
                    size: "medium"
                })), L && n.a.createElement(y.d, null), M && D && n.a.createElement(y.c, null), M && k && k.logItems.length > 0 && n.a.createElement(r.s.Body, {
                    ref: V
                }, null == k ? void 0 : k.logItems.map((function(e) {
                    return n.a.createElement(r.s.Row, {
                        key: e.id
                    }, n.a.createElement(r.s.Cell, null, n.a.createElement(r.b, {
                        className: "ellipsis bold",
                        onClick: function() {
                            var a;
                            a = e.id, x(t, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.next = 2, s.b.checkSessionId();
                                        case 2:
                                            v.push("#detail/".concat(a), T(a));
                                        case 3:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        }
                    }, d.e ? l("audit.lbl.detail") : e.message)), n.a.createElement(r.s.Cell, {
                        size: "xlarge",
                        cellTitle: l("audit.log.message.label.sender")
                    }, n.a.createElement(y.e, {
                        name: e.senderName,
                        email: e.senderEmail,
                        newLine: !0
                    })), n.a.createElement(r.s.Cell, {
                        size: "xlarge",
                        cellTitle: l("audit.log.message.label.receiver")
                    }, n.a.createElement(y.e, {
                        name: e.receiverCount > 1 ? l("audit.lbl.count", {
                            n: e.receiverCount
                        }) : e.receiverName,
                        email: e.receiverEmail,
                        newLine: !0
                    })), n.a.createElement(r.s.Cell, {
                        size: "medium",
                        cellTitle: l("audit.log.message.detail.date")
                    }, n.a.createElement("span", null, n.a.createElement(y.a, {
                        date: e.date
                    }))), n.a.createElement(r.s.Cell, {
                        size: "medium",
                        pcOnly: !0
                    }, n.a.createElement("span", null, e.roomId)))
                })))), M && n.a.createElement(p.a, null))), n.a.createElement(b.e, {
                    hash: "#detail/:id"
                }, n.a.createElement(N, null)))
            }

            function S() {
                return n.a.createElement(o.b, null, n.a.createElement(p.b, {
                    serviceCode: "message",
                    logToItem: M,
                    serviceAPI: function(e) {
                        return s.c.getMessageLogs(e)
                    },
                    initialLoad: !1
                }, n.a.createElement(A, null)))
            }
        }
    }
]);
//# sourceMappingURL=1288.c1ba11b45b9c7e889702.js.map