(window.webpackJsonp = window.webpackJsonp || []).push([
    [1310], {
        2508: function(e, a, l) {
            "use strict";
            l.r(a);
            var t = l(0),
                i = l.n(t),
                n = l(214),
                o = l(139),
                c = l(53),
                d = l(1733),
                r = l(1715),
                s = l(1713),
                m = l(1693),
                u = l(1725),
                b = l(1721),
                E = l(1729),
                p = function(e) {
                    var a = e.detailList;
                    return Object.assign(Object.assign({}, e), {
                        subject: e.subject || "-",
                        noteId: e.noteId || "-",
                        detail: Array.isArray(a) ? Object(b.c)(a) : void 0
                    })
                },
                g = function() {
                    var e = Object(o.a)().t,
                        a = Object(b.d)(),
                        l = a.ready,
                        t = a.openDownloadLayer,
                        r = a.initialQueryParams,
                        p = a.validateSearchForm,
                        g = a.handleErrorSearchForm,
                        v = a.handleSubmitSearchForm,
                        y = a.data,
                        _ = a.error,
                        h = a.listRef,
                        w = a.handleClickListItemEventTarget,
                        C = a.isFreePlan,
                        I = y && 0 === y.logItems.length;
                    return i.a.createElement(m.c, {
                        breadcrumbs: [{
                            label: e("gnb.audit")
                        }]
                    }, i.a.createElement(m.b, {
                        className: "audit fix_layout",
                        title: e("lnb.audit.clovanote"),
                        guide: "/adm-adclova-qm",
                        warnningRibbon: e("audit.policy.guidemessage"),
                        task: i.a.createElement(n.d, {
                            label: e("audit.btn.downloadLogs"),
                            type: "outlined",
                            size: "large",
                            onClick: function() {
                                var e = "line" === c.a.TARGET ? "ainote" : "clovanote";
                                t(e)
                            },
                            disabled: I || C
                        })
                    }, l && i.a.createElement(i.a.Fragment, null, i.a.createElement(n.s, null, i.a.createElement(s.b, {
                        initialValues: r,
                        validate: p,
                        onError: g,
                        onSubmit: v
                    }, i.a.createElement(u.d, null, i.a.createElement(n.o.Item, {
                        label: e("audit.listHeader.title")
                    }, i.a.createElement(s.a, {
                        type: n.j,
                        name: "subject",
                        initialValue: ""
                    })), i.a.createElement(n.o.Item, {
                        label: e("audit.log.clovanote.category")
                    }, i.a.createElement(s.a, {
                        type: u.e,
                        name: "type",
                        initialValue: "",
                        options: [{
                            id: "",
                            label: e("audit.label.all")
                        }, {
                            id: "note",
                            label: e("audit.log.clovanote.category.note")
                        }, {
                            id: "folder",
                            label: e("audit.log.clovanote.category.folder")
                        }, {
                            id: "trash",
                            label: e("audit.log.clovanote.category.trash")
                        }]
                    })), i.a.createElement(n.o.Item, {
                        label: e("audit.log.clovanote.id")
                    }, i.a.createElement(s.a, {
                        type: n.j,
                        name: "noteId",
                        initialValue: ""
                    })), i.a.createElement(n.o.Item, {
                        label: e("audit.listHeader.act")
                    }, i.a.createElement(s.a, {
                        type: u.e,
                        name: "action",
                        initialValue: "",
                        options: [{
                            id: "",
                            label: e("audit.label.all")
                        }, {
                            id: "create_note",
                            label: e("audit.log.clovanote.act.note_create")
                        }, {
                            id: "read_note",
                            label: e("audit.log.clovanote.act.note_open")
                        }, {
                            id: "download_audio",
                            label: e("audit.log.clovanote.act.download_wav")
                        }, {
                            id: "download_script",
                            label: e("audit.log.clovanote.act.download_txt")
                        }, {
                            id: "download_annotation",
                            label: e("audit.log.clovanote.act.download_memo")
                        }, {
                            id: "create_sharednote",
                            label: e("audit.log.clovanote.act.share_create")
                        }, {
                            id: "delete_sharednote",
                            label: e("audit.log.clovanote.act.share_delete")
                        }, {
                            id: "trash_in",
                            label: e("audit.log.clovanote.act.delete")
                        }, {
                            id: "delete",
                            label: e("audit.log.clovanote.act.trash_delete")
                        }, {
                            id: "delete_trash_all",
                            label: e("audit.log.clovanote.act.trash_delete_all")
                        }]
                    })), i.a.createElement(n.o.Item, {
                        label: e("audit.listHeader.user")
                    }, i.a.createElement(s.a, {
                        type: u.f,
                        name: "email",
                        initialValue: ""
                    })), i.a.createElement(n.o.Item, {
                        label: e("audit.listHeader.svctype")
                    }, i.a.createElement(s.a, {
                        type: u.e,
                        name: "serviceType",
                        initialValue: "",
                        options: [{
                            id: "",
                            label: e("audit.label.all")
                        }, {
                            id: "pcweb",
                            label: e("audit.log.clovanote.serviceType.pc")
                        }, {
                            id: "mobileapp",
                            label: e("audit.log.clovanote.serviceType.mobile")
                        }]
                    })))), y && i.a.createElement(n.s.Head, {
                        style: {
                            paddingRight: "2px"
                        }
                    }, i.a.createElement(n.s.Row, null, i.a.createElement(n.s.Cell, null, e("audit.listHeader.title")), i.a.createElement(n.s.Cell, {
                        size: "medium"
                    }, e("audit.log.clovanote.category")), i.a.createElement(n.s.Cell, {
                        size: "large"
                    }, e("audit.log.clovanote.id")), i.a.createElement(n.s.Cell, {
                        size: "medium"
                    }, e("audit.listHeader.act")), i.a.createElement(n.s.Cell, {
                        size: "large"
                    }, e("audit.listHeader.user")), i.a.createElement(n.s.Cell, {
                        size: "medium"
                    }, e("audit.listHeader.date")), i.a.createElement(n.s.Cell, {
                        size: "medium"
                    }, e("audit.listHeader.svctype")))), _ && i.a.createElement(E.d, null), I && i.a.createElement(E.c, null), y && y.logItems.length > 0 && i.a.createElement(n.s.Body, {
                        ref: h
                    }, y.logItems.map((function(a) {
                        return i.a.createElement(n.s.Row, {
                            key: a.id
                        }, i.a.createElement(n.s.Cell, null, a.detail ? i.a.createElement(d.a, {
                            className: "ellipsis bold",
                            onClick: function() {
                                w(a.id)
                            }
                        }, a.subject) : i.a.createElement("span", {
                            className: "ellipsis bold"
                        }, a.subject)), i.a.createElement(n.s.Cell, {
                            size: "medium",
                            cellTitle: e("audit.log.clovanote.category")
                        }, i.a.createElement("span", {
                            className: "ellipsis ellipsis_line2"
                        }, a.type)), i.a.createElement(n.s.Cell, {
                            size: "large",
                            cellTitle: e("audit.log.clovanote.id"),
                            pcOnly: !0
                        }, i.a.createElement("span", {
                            className: "ellipsis ellipsis_line2"
                        }, a.noteId)), i.a.createElement(n.s.Cell, {
                            size: "medium",
                            cellTitle: e("audit.listHeader.act")
                        }, i.a.createElement("span", null, a.action)), i.a.createElement(n.s.Cell, {
                            size: "large",
                            cellTitle: e("audit.listHeader.user")
                        }, i.a.createElement("span", {
                            className: "ellipsis",
                            title: a.name
                        }, a.name), i.a.createElement(E.b, {
                            email: a.email
                        })), i.a.createElement(n.s.Cell, {
                            size: "medium",
                            cellTitle: e("audit.listHeader.date")
                        }, i.a.createElement("span", null, i.a.createElement(E.a, {
                            date: a.date
                        }))), i.a.createElement(n.s.Cell, {
                            size: "medium",
                            cellTitle: e("audit.listHeader.svctype"),
                            pcOnly: !0
                        }, i.a.createElement("span", null, a.serviceType)))
                    })))), i.a.createElement(b.a, null))))
                };
            a.default = function() {
                return i.a.createElement(r.b, null, i.a.createElement(b.b, {
                    serviceCode: "clovanote",
                    logToItem: p
                }, i.a.createElement(g, null)))
            }
        }
    }
]);
//# sourceMappingURL=1310.6d7a807ff50a16764508.js.map