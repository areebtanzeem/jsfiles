(window.webpackJsonp = window.webpackJsonp || []).push([
    [1309], {
        2660: function(e, a, t) {
            "use strict";
            t.r(a), t.d(a, "default", (function() {
                return p
            }));
            var l = t(0),
                n = t.n(l),
                i = t(139),
                d = t(1715),
                s = t(1713),
                c = t(1693),
                r = t(37),
                m = t(1726),
                u = t(1725),
                o = t(1721),
                E = t(1729),
                b = t(1692),
                g = function() {
                    var e = Object(i.a)().t,
                        a = Object(c.g)().state,
                        t = void 0 === a ? {} : a;
                    return n.a.createElement(c.d, {
                        className: "audit",
                        title: e("audit.lbl.detail")
                    }, n.a.createElement("h4", {
                        className: "sub_title"
                    }, e("audit.log.call.detail.callinfo")), n.a.createElement("div", {
                        className: "detail_info"
                    }, n.a.createElement("strong", {
                        className: "tit"
                    }, t.callType), n.a.createElement("dl", null, n.a.createElement("dt", null, e("audit.listHeader.user")), n.a.createElement("dd", null, n.a.createElement("span", {
                        className: "name"
                    }, t.userName), n.a.createElement("span", {
                        className: "email"
                    }, t.email)), n.a.createElement("dt", null, e("audit.log.message.detail.date")), n.a.createElement("dd", null, t.date), n.a.createElement("dt", null, e("audit.log.message.lbl.sessionId")), n.a.createElement("dd", null, t.sessionId), n.a.createElement("dt", null, e("audit.log.call.detail.roomid")), n.a.createElement("dd", null, t.roomId), n.a.createElement("dt", null, n.a.createElement(b.a, {
                        i18nKey: "audit.log.call.detail.URL_br"
                    })), n.a.createElement("dd", null, t.url))))
                };

            function h(e) {
                return {
                    id: e.id,
                    uuid: e.uuid,
                    callType: e.callType,
                    email: e.email,
                    userName: e.name,
                    userId: e.id,
                    sessionId: e.sessionId,
                    roomId: e.channelNo,
                    date: e.date,
                    url: e.link
                }
            }
            var N = function() {
                var e = Object(i.a)().t,
                    a = Object(c.f)(),
                    t = Object(o.d)(),
                    l = t.ready,
                    d = t.openDownloadLayer,
                    b = t.data,
                    h = t.error,
                    N = t.handleSubmitSearchForm,
                    p = t.initialQueryParams,
                    v = t.searchDetailOpened,
                    _ = t.handleChangeSearchDetailOpened,
                    w = t.getClickedItem,
                    I = t.validateSearchForm,
                    f = t.handleErrorSearchForm,
                    y = t.listRef,
                    O = t.isFreePlan,
                    k = b && 0 === b.logItems.length;
                return n.a.createElement(c.c, {
                    breadcrumbs: [{
                        label: e("gnb.audit")
                    }]
                }, n.a.createElement(c.b, {
                    className: "audit fix_layout",
                    title: e("lnb.audit.call"),
                    guide: "/adm-adcall-qm",
                    warnningRibbon: e("audit.policy.guidemessage"),
                    headless: v,
                    task: n.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: function() {
                            d()
                        },
                        disabled: k || O
                    }, e("audit.btn.downloadLogs"))
                }, l && n.a.createElement(n.a.Fragment, null, n.a.createElement("div", {
                    className: "tb_wrap"
                }, n.a.createElement(s.b, {
                    initialValues: p,
                    validate: I,
                    onError: f,
                    onSubmit: N
                }, n.a.createElement(u.g, {
                    detailOpened: v,
                    onChangeDetailOpened: _
                }, n.a.createElement(u.g.DetailItem, {
                    label: e("audit.listHeader.user")
                }, n.a.createElement(s.a, {
                    type: u.j,
                    name: "email",
                    initialValue: ""
                })), n.a.createElement(u.g.DetailItem, {
                    label: e("audit.log.message.lbl.sessionId")
                }, n.a.createElement(s.a, {
                    type: u.i,
                    name: "sessionId",
                    initialValue: ""
                })), n.a.createElement(u.g.DetailItem, {
                    label: e("audit.log.call.detail.roomid")
                }, n.a.createElement(s.a, {
                    type: u.i,
                    name: "channelNo",
                    initialValue: ""
                })), n.a.createElement(u.g.DetailItem, {
                    label: e("audit.log.call.detail.URL")
                }, n.a.createElement(s.a, {
                    type: u.i,
                    name: "link",
                    initialValue: "",
                    placeholder: "https://",
                    getFilteredValue: m.i
                })))), n.a.createElement("div", {
                    className: "lw_table tb_cols_head tb_msg"
                }, n.a.createElement("div", {
                    className: "lw_tr thead"
                }, n.a.createElement("div", {
                    className: "lw_th cont"
                }, e("lnb.audit.call")), n.a.createElement("div", {
                    className: "lw_th user"
                }, e("audit.listHeader.user")), n.a.createElement("div", {
                    className: "lw_th date"
                }, e("audit.listHeader.date")), n.a.createElement("div", {
                    className: "lw_th ssid"
                }, e("audit.log.message.lbl.sessionId")))), h && n.a.createElement(E.d, null), k && n.a.createElement(E.c, null), b && b.logItems.length > 0 && n.a.createElement("div", {
                    className: "lw_table_scroll",
                    ref: y
                }, n.a.createElement("div", {
                    className: "lw_table tb_cols tb_msg"
                }, b.logItems.map((function(t) {
                    return n.a.createElement("div", {
                        className: "lw_tr",
                        key: t.id
                    }, n.a.createElement("div", {
                        className: "lw_td cont"
                    }, n.a.createElement("a", {
                        href: "#",
                        className: "tit",
                        onClick: Object(r.a)((function() {
                            var e;
                            e = t.id, a.push("#detail/".concat(e), w(e))
                        }))
                    }, n.a.createElement("span", null, t.callType))), n.a.createElement("div", {
                        className: "lw_td user",
                        title: e("audit.listHeader.user")
                    }, n.a.createElement("div", {
                        className: "box"
                    }, n.a.createElement(E.e, {
                        name: t.userName,
                        email: t.email
                    }))), n.a.createElement("div", {
                        className: "lw_td date",
                        title: e("audit.log.message.detail.date")
                    }, n.a.createElement(E.a, {
                        date: t.date
                    })), n.a.createElement("div", {
                        className: "lw_td ssid",
                        title: e("audit.log.message.lbl.sessionId")
                    }, t.sessionId))
                }))))), n.a.createElement(o.a, null))), n.a.createElement(c.e, {
                    hash: "#detail/:id"
                }, n.a.createElement(g, null)))
            };

            function p() {
                return n.a.createElement(d.b, null, n.a.createElement(o.b, {
                    logToItem: h,
                    serviceCode: "call"
                }, n.a.createElement(N, null)))
            }
        }
    }
]);
//# sourceMappingURL=1309.8f168aa203ba253be522.js.map