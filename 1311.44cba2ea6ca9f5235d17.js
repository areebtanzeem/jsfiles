(window.webpackJsonp = window.webpackJsonp || []).push([
    [1311], {
        2510: function(e, a, l) {
            "use strict";
            l.r(a);
            var t = l(0),
                i = l.n(t),
                r = l(214),
                n = l(21),
                d = l.n(n),
                c = l(139),
                u = l(1715),
                o = l(6),
                s = l(1713),
                v = l(15),
                m = l(1693),
                p = l(1725),
                E = l(1721),
                b = l(1729);

            function g(e) {
                return function(e) {
                    if (Array.isArray(e)) return T(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || function(e, a) {
                    if (e) {
                        if ("string" == typeof e) return T(e, a);
                        var l = {}.toString.call(e).slice(8, -1);
                        return "Object" === l && e.constructor && (l = e.constructor.name), "Map" === l || "Set" === l ? Array.from(e) : "Arguments" === l || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(l) ? T(e, a) : void 0
                    }
                }(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function T(e, a) {
                (null == a || a > e.length) && (a = e.length);
                for (var l = 0, t = Array(a); l < a; l++) t[l] = e[l];
                return t
            }
            var y = function(e) {
                    return Object.assign(Object.assign({}, e), {
                        detail: Object(E.c)(e.spathDetailList)
                    })
                },
                R = function() {
                    var e = Object(c.a)().t,
                        a = Object(v.e)().data.services,
                        l = Object(E.d)(),
                        t = l.ready,
                        n = l.openDownloadLayer,
                        u = l.data,
                        T = l.error,
                        y = l.handleSubmitSearchForm,
                        R = l.initialQueryParams,
                        _ = l.searchDetailOpened,
                        N = l.handleChangeSearchDetailOpened,
                        I = l.handleClickListItemEventTarget,
                        P = l.validateSearchForm,
                        U = l.handleErrorSearchForm,
                        C = l.listRef,
                        O = l.isFreePlan,
                        h = u && 0 === u.logItems.length;
                    return i.a.createElement(m.c, {
                        breadcrumbs: [{
                            label: e("gnb.audit")
                        }]
                    }, i.a.createElement(m.b, {
                        className: "audit fix_layout",
                        title: a.has("drive") ? e("audit.log.drive.contHeader.title") : e("stat.drive.usage.share.teamgroup.lbl"),
                        guide: "/adm-addr-qm",
                        warnningRibbon: e("audit.policy.guidemessage"),
                        task: i.a.createElement("button", {
                            type: "button",
                            className: "lw_btn",
                            onClick: function() {
                                n()
                            },
                            disabled: h || O
                        }, e("audit.btn.downloadLogs"))
                    }, t && i.a.createElement(i.a.Fragment, null, i.a.createElement("div", {
                        className: "tb_wrap"
                    }, i.a.createElement(s.b, {
                        initialValues: R,
                        validate: P,
                        onError: U,
                        onSubmit: y
                    }, i.a.createElement(p.g, {
                        detailOpened: _,
                        onChangeDetailOpened: N
                    }, i.a.createElement(p.g.DetailItem, {
                        label: e("audit.listHeader.user")
                    }, i.a.createElement(s.a, {
                        type: p.j,
                        name: "email",
                        initialValue: ""
                    })), i.a.createElement(p.g.DetailItem, {
                        label: e("audit.listHeader.location")
                    }, i.a.createElement(s.a, {
                        type: p.c,
                        name: "teamroomName",
                        initialValue: ""
                    })), i.a.createElement(p.g.DetailItem, {
                        label: e("audit.log.filter.action")
                    }, i.a.createElement(s.a, {
                        type: p.h,
                        name: "action",
                        options: [{
                            value: "",
                            label: e("audit.label.all")
                        }, {
                            value: "CP",
                            label: e("audit.log.drive.actionType.CP")
                        }, {
                            value: "UP",
                            label: e("audit.log.drive.actionType.UP")
                        }, {
                            value: "DN",
                            label: e("audit.log.drive.actionType.DN")
                        }, {
                            value: "MV",
                            label: e("audit.log.drive.actionType.MV")
                        }, {
                            value: "RM",
                            label: e("audit.log.drive.actionType.RM")
                        }, {
                            value: "RN",
                            label: e("audit.log.drive.actionType.RN")
                        }, {
                            value: "WRM",
                            label: e("audit.log.drive.actionType.WRM")
                        }, {
                            value: "RESTORE",
                            label: e("audit.log.drive.actionType.RESTORE")
                        }, {
                            value: "MKFD",
                            label: e("audit.log.drive.actionType.MKFD")
                        }, {
                            value: "MKSHR",
                            label: e("audit.log.drive.actionType.MKSHR")
                        }, {
                            value: "MNGSHR",
                            label: e("audit.log.drive.actionType.MNGSHR")
                        }, {
                            value: "RMSHR",
                            label: e("audit.log.drive.actionType.RMSHR")
                        }, {
                            value: "CANCEL",
                            label: e("audit.log.drive.actionType.CANCEL")
                        }, {
                            value: "MKSHRPR",
                            label: e("audit.log.drive.actionType.MKSHRPR")
                        }, {
                            value: "MNGSHRPR",
                            label: e("audit.log.drive.actionType.MNGSHRPR")
                        }, {
                            value: "RMSHRPR",
                            label: e("audit.log.drive.actionType.RMSHRPR")
                        }, {
                            value: "MKURL",
                            label: e("audit.log.drive.actionType.MKURL")
                        }, {
                            value: "CHLKOPT",
                            label: e("audit.log.drive.actionType.CHLKOPT")
                        }, {
                            value: "RMURL",
                            label: e("audit.log.drive.actionType.RMURL")
                        }, {
                            value: "ACCLKHIST",
                            label: e("audit.log.drive.actionType.ACCLKHIST")
                        }, {
                            value: "FVUP",
                            label: e("audit.log.drive.actionType.FVUP")
                        }, {
                            value: "FVRS",
                            label: e("audit.log.drive.actionType.FVRS")
                        }, {
                            value: "FVRM",
                            label: e("audit.log.drive.actionType.FVRM")
                        }, {
                            value: "FVDN",
                            label: e("audit.log.drive.actionType.FVDN")
                        }].concat(g(o.g ? [{
                            value: "AUTOUP",
                            label: e("audit.log.drive.actionType.AUTOUP")
                        }] : []), [{
                            value: "LOCK",
                            label: e("audit.log.drive.actionType.LOCK")
                        }, {
                            value: "UNLOCK",
                            label: e("audit.log.drive.actionType.UNLOCK")
                        }, {
                            value: "GROUP_UPDATE",
                            label: e("audit.log.drive.actionType.GROUP_UPDATE")
                        }, {
                            value: "PUBLIC_GROUP_CREATE",
                            label: e("audit.log.drive.actionType.PUBLIC_GROUP_CREATE")
                        }, {
                            value: "PUBLIC_GROUP_UPDATE",
                            label: e("audit.log.drive.actionType.PUBLIC_GROUP_UPDATE")
                        }, {
                            value: "PUBLIC_GROUP_INACTIVE",
                            label: e("audit.log.drive.actionType.PUBLIC_GROUP_INACTIVE")
                        }, {
                            value: "PUBLIC_GROUP_RESTORE",
                            label: e("audit.log.drive.actionType.PUBLIC_GROUP_RESTORE")
                        }, {
                            value: "PUBLIC_GROUP_DELETE",
                            label: e("audit.log.drive.actionType.PUBLIC_GROUP_DELETE")
                        }, {
                            value: "FILE_REQUEST_CREATE",
                            label: e("audit.log.drive.actionType.MKREQU")
                        }, {
                            value: "FILE_REQUEST_UPDATE",
                            label: e("audit.log.drive.actionType.CHREQU")
                        }, {
                            value: "FILE_REQUEST_DELETE",
                            label: e("audit.log.drive.actionType.RMREQU")
                        }]),
                        initialValue: ""
                    })), i.a.createElement(p.g.DetailItem, {
                        label: e("audit.log.admin.detail.fieldName")
                    }, i.a.createElement(s.a, {
                        type: p.i,
                        name: "filePath",
                        initialValue: ""
                    })), i.a.createElement(p.g.DetailItem, {
                        label: e("audit.listHeader.ip")
                    }, i.a.createElement(s.a, {
                        type: p.i,
                        name: "ip",
                        initialValue: ""
                    })), i.a.createElement(p.g.DetailItem, {
                        label: e("audit.listHeader.result")
                    }, i.a.createElement(s.a, {
                        type: p.h,
                        name: "result",
                        options: [{
                            value: "",
                            label: e("audit.label.all")
                        }, {
                            value: "SUCC",
                            label: e("audit.resultType.SUCCESS")
                        }, {
                            value: "FAIL",
                            label: e("audit.resultType.FAIL")
                        }],
                        initialValue: ""
                    })), i.a.createElement(p.g.DetailItem, {
                        label: e("audit.listHeader.svctype")
                    }, i.a.createElement(s.a, {
                        type: p.h,
                        name: "serviceType",
                        options: [{
                            value: "",
                            label: e("audit.label.all")
                        }, {
                            value: "WIN_APP",
                            label: e("audit.log.admin.serviceType.windows.pcapp")
                        }, {
                            value: "MAC_APP",
                            label: e("audit.log.admin.serviceType.mac.pcapp")
                        }, {
                            value: "WIN",
                            label: e("audit.log.drive.serviceType.WIN")
                        }, {
                            value: "MAC",
                            label: e("audit.log.drive.serviceType.MAC")
                        }, {
                            value: "ANDROID",
                            label: e("audit.log.drive.serviceType.ANDROID")
                        }, {
                            value: "IOS",
                            label: e("audit.log.drive.serviceType.IOS")
                        }, {
                            value: "DRIVE_ANDROID",
                            label: e("audit.log.drive.serviceType.ANDROID.Drive")
                        }, {
                            value: "DRIVE_IOS",
                            label: e("audit.log.drive.serviceType.IOS.Drive")
                        }, {
                            value: "WEB",
                            label: e("audit.log.admin.serviceType.pc")
                        }, {
                            value: "HTML5",
                            label: e("audit.log.drive.serviceType.HTML5")
                        }].concat(g(o.g ? [{
                            value: "AIR",
                            label: e("audit.log.drive.serviceType.AIR")
                        }] : []), [{
                            value: "OPENAPI",
                            label: e("audit.log.drive.serviceType.OpenAPI")
                        }, {
                            value: "ETC",
                            label: e("audit.log.drive.serviceType.ETC")
                        }]),
                        initialValue: ""
                    })))), i.a.createElement("div", {
                        className: "lw_table tb_cols_head tb_drive"
                    }, i.a.createElement("div", {
                        className: "lw_tr thead"
                    }, i.a.createElement("div", {
                        className: "lw_th cont"
                    }, e("audit.log.admin.detail.fieldName")), i.a.createElement("div", {
                        className: "lw_th status"
                    }, e("audit.listHeader.result")), i.a.createElement("div", {
                        className: "lw_th task"
                    }, e("audit.log.filter.action")), i.a.createElement("div", {
                        className: "lw_th user"
                    }, e("audit.listHeader.user")), i.a.createElement("div", {
                        className: "lw_th date"
                    }, e("audit.listHeader.date")), i.a.createElement("div", {
                        className: "lw_th changes"
                    }, e("audit.listHeader.update")), i.a.createElement("div", {
                        className: "lw_th ip"
                    }, e("audit.listHeader.ip")), i.a.createElement("div", {
                        className: "lw_th svctype"
                    }, e("audit.listHeader.svctype")), i.a.createElement("div", {
                        className: "lw_th group"
                    }, e("audit.listHeader.location")))), T && i.a.createElement(b.d, null), h && i.a.createElement(b.c, null), u && u.logItems.length > 0 && i.a.createElement("div", {
                        className: "lw_table_scroll",
                        ref: C
                    }, i.a.createElement("div", {
                        className: "lw_table tb_cols tb_drive"
                    }, u.logItems.map((function(a, l) {
                        return i.a.createElement("div", {
                            className: "lw_tr",
                            key: l
                        }, i.a.createElement("div", {
                            className: "lw_td cont"
                        }, a.detail ? i.a.createElement(r.b, {
                            className: "tit",
                            onClick: function() {
                                I(a.id)
                            }
                        }, i.a.createElement("p", {
                            className: "path"
                        }, a.spath)) : i.a.createElement("p", {
                            className: "path"
                        }, a.spath)), i.a.createElement("div", {
                            className: "lw_td status"
                        }, i.a.createElement("strong", {
                            className: d()({
                                fail: "FAIL" === a.resultKey
                            })
                        }, a.result)), i.a.createElement("div", {
                            className: "lw_td task",
                            title: e("audit.log.filter.action")
                        }, a.action), i.a.createElement("div", {
                            className: "lw_td user",
                            title: e("audit.listHeader.user")
                        }, i.a.createElement("div", {
                            className: "box"
                        }, i.a.createElement(b.e, {
                            name: a.name,
                            email: a.email
                        }))), i.a.createElement("div", {
                            className: "lw_td date",
                            title: e("audit.listHeader.date")
                        }, i.a.createElement(b.a, {
                            date: a.date
                        })), i.a.createElement("div", {
                            className: "lw_td changes"
                        }, a.dpath), i.a.createElement("div", {
                            className: "lw_td ip"
                        }, a.sip), i.a.createElement("div", {
                            className: "lw_td svctype"
                        }, a.service), i.a.createElement("div", {
                            className: "lw_td group"
                        }, a.teamroomName))
                    }))))), i.a.createElement(E.a, null))))
                };
            a.default = function() {
                return i.a.createElement(u.b, null, i.a.createElement(E.b, {
                    logToItem: y,
                    serviceCode: "drive"
                }, i.a.createElement(R, null)))
            }
        }
    }
]);
//# sourceMappingURL=1311.44cba2ea6ca9f5235d17.js.map