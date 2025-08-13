(window.webpackJsonp = window.webpackJsonp || []).push([
    [13], {
        1707: function(e, t, a) {
            "use strict";
            a.d(t, "c", (function() {
                return m
            })), a.d(t, "d", (function() {
                return p
            })), a.d(t, "b", (function() {
                return f
            })), a.d(t, "g", (function() {
                return E
            })), a.d(t, "e", (function() {
                return _
            })), a.d(t, "h", (function() {
                return g
            })), a.d(t, "a", (function() {
                return T
            })), a.d(t, "f", (function() {
                return b
            }));
            var n, r, o, c, i = a(10),
                l = a(4),
                s = a(217);

            function u(e) {
                return (u = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function d(e, t, a) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != u(e) || !e) return e;
                        var a = e[Symbol.toPrimitive];
                        if (void 0 !== a) {
                            var n = a.call(e, t || "default");
                            if ("object" != u(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == u(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: a,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = a, e
            }
            var m = (d(n = {}, s.a.core.productGroupId, i.a.t("gsaas.product.collabo")), d(n, l.f.COR_FR, i.a.t("gsaas.product.collabo")), d(n, l.f.COR_LT, i.a.t("gsaas.product.collabo")), d(n, l.f.COR_STD, i.a.t("gsaas.product.collabo")), d(n, l.f.COR_STD_P, i.a.t("gsaas.product.collabo")), d(n, l.f.COR_T, i.a.t("gsaas.product.collabo")), d(n, s.a.drive.productGroupId, i.a.t("gsaas.product.drive")), d(n, l.f.DRV_LT, i.a.t("gsaas.product.drive")), d(n, l.f.DRV_STD, i.a.t("gsaas.product.drive")), d(n, l.f.DRV_STD_P, i.a.t("gsaas.product.drive")), d(n, l.f.DRV_T, i.a.t("gsaas.product.drive")), d(n, s.a.clovaNote.productGroupId, i.a.t("product.clovanote")), d(n, l.f.CNT_LT, i.a.t("product.clovanote")), d(n, l.f.CNT_TM, i.a.t("product.clovanote")), d(n, l.f.CNT_BZ, i.a.t("product.clovanote")), d(n, l.f.CNT_BZP, i.a.t("product.clovanote")), d(n, l.f.CNT_ENT, i.a.t("product.clovanote")), d(n, l.f.CNT_T, i.a.t("product.clovanote")), d(n, s.a.approval.productGroupId, i.a.t("gsaas.category.support")), d(n, l.f.APP_STD, i.a.t("gsaas.category.support")), d(n, l.f.APP_T, i.a.t("gsaas.category.support")), d(n, s.a.attendance.productGroupId, i.a.t("gsaas.category.support")), d(n, l.f.ATT_STD, i.a.t("gsaas.category.support")), d(n, l.f.ATT_T, i.a.t("gsaas.category.support")), d(n, s.a.payroll.productGroupId, i.a.t("gsaas.category.support")), d(n, l.f.PAY_STD, i.a.t("gsaas.category.support")), d(n, l.f.PAY_T, i.a.t("gsaas.category.support")), d(n, s.a.finance.productGroupId, i.a.t("gsaas.category.support")), d(n, l.f.FIN_STD, i.a.t("gsaas.category.support")), d(n, l.f.FIN_T, i.a.t("gsaas.category.support")), d(n, s.a.storage.productGroupId, i.a.t("gsaas.product.sstg")), d(n, l.f.STG_1T, i.a.t("gsaas.product.sstg")), d(n, l.f.STG_5T, i.a.t("gsaas.product.sstg")), d(n, l.f.STG_10T, i.a.t("gsaas.product.sstg")), d(n, l.f.STG_25T, i.a.t("gsaas.product.sstg")), d(n, l.f.STG_50T, i.a.t("gsaas.product.sstg")), d(n, l.f.STG_100T, i.a.t("gsaas.product.sstg")), d(n, l.f.STG_500T, i.a.t("gsaas.product.sstg")), d(n, s.a.lineWorks.productGroupId, i.a.t("gsaas.product.lw")), d(n, l.f.WORKS_FREE, i.a.t("gsaas.product.lw")), d(n, l.f.WORKS_STANDARD, i.a.t("gsaas.product.lw")), d(n, l.f.WORKS_STANDARD_TRIAL, i.a.t("gsaas.product.lw")), d(n, l.f.WORKS_ADVANCED, i.a.t("gsaas.product.lw")), d(n, l.f.WORKS_ADVANCED_TRIAL, i.a.t("gsaas.product.lw")), d(n, s.a.roger.productGroupId, i.a.t("gsaas.product.roger")), d(n, l.f.ROGER_FREE, i.a.t("gsaas.product.roger")), d(n, l.f.ROGER_STANDARD, i.a.t("gsaas.product.roger")), d(n, l.f.ROGER_STANDARD_TRIAL, i.a.t("gsaas.product.roger")), d(n, l.f.ROGER_ADVANCED, i.a.t("gsaas.product.roger")), d(n, l.f.ROGER_ADVANCED_TRIAL, i.a.t("gsaas.product.roger")), d(n, s.a.aiNote.productGroupId, i.a.t("gsaas.product.ainote")), d(n, l.f.AINOTE_FREE, i.a.t("gsaas.product.ainote")), d(n, l.f.AINOTE_SOLO, i.a.t("gsaas.product.ainote")), d(n, l.f.AINOTE_SOLO_TRIAL, i.a.t("gsaas.product.ainote")), d(n, l.f.AINOTE_TEAM, i.a.t("gsaas.product.ainote")), d(n, l.f.AINOTE_TEAM_TRIAL, i.a.t("gsaas.product.ainote")), d(n, l.f.AINOTE_BUSINESS, i.a.t("gsaas.product.ainote")), d(n, l.f.AINOTE_BUSINESS_TRIAL, i.a.t("gsaas.product.ainote")), d(n, l.f.AINOTE_ENTERPRISE, i.a.t("gsaas.product.ainote")), d(n, l.f.AINOTE_ENTERPRISE_TRIAL, i.a.t("gsaas.product.ainote")), n),
                p = (d(r = {}, s.a.core.productGroupId, i.a.t("gsaas.product.collabo")), d(r, l.f.COR_FR, i.a.t("gsaas.product.collabo")), d(r, l.f.COR_LT, i.a.t("gsaas.product.collabo")), d(r, l.f.COR_STD, i.a.t("gsaas.product.collabo")), d(r, l.f.COR_STD_P, i.a.t("gsaas.product.collabo")), d(r, l.f.COR_T, i.a.t("gsaas.product.collabo")), d(r, s.a.drive.productGroupId, i.a.t("gsaas.product.drive")), d(r, l.f.DRV_LT, i.a.t("gsaas.product.drive")), d(r, l.f.DRV_STD, i.a.t("gsaas.product.drive")), d(r, l.f.DRV_STD_P, i.a.t("gsaas.product.drive")), d(r, l.f.DRV_T, i.a.t("gsaas.product.drive")), d(r, s.a.clovaNote.productGroupId, i.a.t("product.clovanote")), d(r, l.f.CNT_LT, i.a.t("product.clovanote")), d(r, l.f.CNT_TM, i.a.t("product.clovanote")), d(r, l.f.CNT_BZ, i.a.t("product.clovanote")), d(r, l.f.CNT_BZP, i.a.t("product.clovanote")), d(r, l.f.CNT_ENT, i.a.t("product.clovanote")), d(r, l.f.CNT_T, i.a.t("product.clovanote")), d(r, s.a.approval.productGroupId, i.a.t("gsaas.product.approval")), d(r, l.f.APP_STD, i.a.t("gsaas.product.approval")), d(r, l.f.APP_T, i.a.t("gsaas.product.approval")), d(r, s.a.attendance.productGroupId, i.a.t("gsaas.product.attendance")), d(r, l.f.ATT_STD, i.a.t("gsaas.product.attendance")), d(r, l.f.ATT_T, i.a.t("gsaas.product.attendance")), d(r, s.a.payroll.productGroupId, i.a.t("gsaas.product.payroll")), d(r, l.f.PAY_STD, i.a.t("gsaas.product.payroll")), d(r, l.f.PAY_T, i.a.t("gsaas.product.payroll")), d(r, s.a.finance.productGroupId, i.a.t("gsaas.product.finance")), d(r, l.f.FIN_STD, i.a.t("gsaas.product.finance")), d(r, l.f.FIN_T, i.a.t("gsaas.product.finance")), d(r, s.a.storage.productGroupId, i.a.t("gsaas.product.sstg")), d(r, l.f.STG_1T, i.a.t("gsaas.product.sstg")), d(r, l.f.STG_5T, i.a.t("gsaas.product.sstg")), d(r, l.f.STG_10T, i.a.t("gsaas.product.sstg")), d(r, l.f.STG_25T, i.a.t("gsaas.product.sstg")), d(r, l.f.STG_50T, i.a.t("gsaas.product.sstg")), d(r, l.f.STG_100T, i.a.t("gsaas.product.sstg")), d(r, l.f.STG_500T, i.a.t("gsaas.product.sstg")), d(r, s.a.lineWorks.productGroupId, i.a.t("gsaas.product.lw")), d(r, l.f.WORKS_FREE, i.a.t("gsaas.product.lw")), d(r, l.f.WORKS_STANDARD, i.a.t("gsaas.product.lw")), d(r, l.f.WORKS_STANDARD_TRIAL, i.a.t("gsaas.product.lw")), d(r, l.f.WORKS_ADVANCED, i.a.t("gsaas.product.lw")), d(r, l.f.WORKS_ADVANCED_TRIAL, i.a.t("gsaas.product.lw")), d(r, s.a.roger.productGroupId, i.a.t("gsaas.product.roger")), d(r, l.f.ROGER_FREE, i.a.t("gsaas.product.roger")), d(r, l.f.ROGER_STANDARD, i.a.t("gsaas.product.roger")), d(r, l.f.ROGER_STANDARD_TRIAL, i.a.t("gsaas.product.roger")), d(r, l.f.ROGER_ADVANCED, i.a.t("gsaas.product.roger")), d(r, l.f.ROGER_ADVANCED_TRIAL, i.a.t("gsaas.product.roger")), d(r, s.a.aiNote.productGroupId, i.a.t("gsaas.product.ainote")), d(r, l.f.AINOTE_FREE, i.a.t("gsaas.product.ainote")), d(r, l.f.AINOTE_SOLO, i.a.t("gsaas.product.ainote")), d(r, l.f.AINOTE_SOLO_TRIAL, i.a.t("gsaas.product.ainote")), d(r, l.f.AINOTE_TEAM, i.a.t("gsaas.product.ainote")), d(r, l.f.AINOTE_TEAM_TRIAL, i.a.t("gsaas.product.ainote")), d(r, l.f.AINOTE_BUSINESS, i.a.t("gsaas.product.ainote")), d(r, l.f.AINOTE_BUSINESS_TRIAL, i.a.t("gsaas.product.ainote")), d(r, l.f.AINOTE_ENTERPRISE, i.a.t("gsaas.product.ainote")), d(r, l.f.AINOTE_ENTERPRISE_TRIAL, i.a.t("gsaas.product.ainote")), r),
                f = (d(o = {}, l.f.COR_FR, i.a.t("gsaas.plan.free")), d(o, l.f.COR_LT, i.a.t("gsaas.plan.lite")), d(o, l.f.COR_STD, i.a.t("gsaas.plan.standard")), d(o, l.f.COR_STD_P, i.a.t("gsaas.plan.standardPlus")), d(o, l.f.COR_T, i.a.t("pay.usagestatus.dashboard.attr.trial_kr")), d(o, l.f.DRV_LT, i.a.t("gsaas.plan.lite")), d(o, l.f.DRV_STD, i.a.t("gsaas.plan.standard")), d(o, l.f.DRV_STD_P, i.a.t("gsaas.plan.standardPlus")), d(o, l.f.DRV_T, i.a.t("pay.usagestatus.dashboard.attr.trial_kr")), d(o, l.f.CNT_LT, i.a.t("gsaas.plan.lite")), d(o, l.f.CNT_TM, i.a.t("gsaas.plan.team")), d(o, l.f.CNT_BZ, i.a.t("gsaas.plan.business")), d(o, l.f.CNT_BZP, i.a.t("clovanote.product.plan.bizplus")), d(o, l.f.CNT_ENT, i.a.t("gsaas.plan.enterprise")), d(o, l.f.CNT_T, i.a.t("pay.usagestatus.dashboard.attr.trial_kr")), d(o, l.f.APP_STD, i.a.t("gsaas.product.approval")), d(o, l.f.APP_T, i.a.t("pay.usagestatus.dashboard.attr.trial_kr")), d(o, l.f.ATT_STD, i.a.t("gsaas.product.attendance")), d(o, l.f.ATT_T, i.a.t("pay.usagestatus.dashboard.attr.trial_kr")), d(o, l.f.PAY_STD, i.a.t("gsaas.product.payroll")), d(o, l.f.PAY_T, i.a.t("pay.usagestatus.dashboard.attr.trial_kr")), d(o, l.f.FIN_STD, i.a.t("gsaas.product.finance")), d(o, l.f.FIN_T, i.a.t("pay.usagestatus.dashboard.attr.trial_kr")), d(o, l.f.STG_1T, "1TB"), d(o, l.f.STG_5T, "5TB"), d(o, l.f.STG_10T, "10TB"), d(o, l.f.STG_25T, "25TB"), d(o, l.f.STG_50T, "50TB"), d(o, l.f.STG_100T, "100TB"), d(o, l.f.STG_500T, "500TB"), d(o, l.f.WORKS_FREE, i.a.t("pay.word.item.free.extension")), d(o, l.f.WORKS_STANDARD, i.a.t("pay.word.item.standard.extension")), d(o, l.f.WORKS_STANDARD_TRIAL, i.a.t("pay.word.item.standard.extension")), d(o, l.f.WORKS_ADVANCED, i.a.t("pay.word.item.advanced.extension")), d(o, l.f.WORKS_ADVANCED_TRIAL, i.a.t("pay.word.item.advanced.extension")), d(o, l.f.ROGER_FREE, i.a.t("pay.word.item.free.extension")), d(o, l.f.ROGER_STANDARD, i.a.t("pay.word.item.standard.extension")), d(o, l.f.ROGER_STANDARD_TRIAL, i.a.t("pay.word.item.standard.extension")), d(o, l.f.ROGER_ADVANCED, i.a.t("pay.word.item.advanced.extension")), d(o, l.f.ROGER_ADVANCED_TRIAL, i.a.t("pay.word.item.advanced.extension")), d(o, l.f.AINOTE_FREE, i.a.t("ainote.free.plan.name")), d(o, l.f.AINOTE_SOLO, i.a.t("ainote.solo.plan.name")), d(o, l.f.AINOTE_SOLO_TRIAL, i.a.t("ainote.solo.plan.name")), d(o, l.f.AINOTE_TEAM, i.a.t("ainote.team.plan.name")), d(o, l.f.AINOTE_TEAM_TRIAL, i.a.t("ainote.team.plan.name")), d(o, l.f.AINOTE_BUSINESS, i.a.t("ainote.business.plan.name")), d(o, l.f.AINOTE_BUSINESS_TRIAL, i.a.t("ainote.business.plan.name")), d(o, l.f.AINOTE_ENTERPRISE, i.a.t("ainote.enterprise.plan.name")), d(o, l.f.AINOTE_ENTERPRISE_TRIAL, i.a.t("ainote.enterprise.plan.name")), o),
                E = function(e) {
                    switch (e) {
                        case l.g.BUSINESS_CONTACT_250K:
                            return 25;
                        case l.g.BUSINESS_CONTACT_500K:
                            return 50;
                        case l.g.BUSINESS_CONTACT_1500K:
                            return 150;
                        case l.g.BUSINESS_CONTACT_5000K:
                            return 500;
                        case l.g.SHARED_STORAGE_1TB:
                            return 1;
                        case l.g.SHARED_STORAGE_5TB:
                            return 5;
                        case l.g.SHARED_STORAGE_10TB:
                            return 10;
                        case l.g.SHARED_STORAGE_25TB:
                            return 25;
                        case l.g.SHARED_STORAGE_50TB:
                            return 50;
                        case l.g.SHARED_STORAGE_100TB:
                            return 100;
                        case l.g.SHARED_STORAGE_500TB:
                            return 500;
                        default:
                            return 0
                    }
                },
                _ = function(e) {
                    var t;
                    switch (e) {
                        case l.g.BUSINESS_CONTACT_250K:
                        case l.g.BUSINESS_CONTACT_500K:
                        case l.g.BUSINESS_CONTACT_1500K:
                        case l.g.BUSINESS_CONTACT_5000K:
                            t = E(e);
                            break;
                        default:
                            return ""
                    }
                    return i.a.t("usagestatus.product.renewal.layer.done.info.contact", {
                        maxnum: t
                    })
                },
                g = function(e) {
                    var t;
                    switch (e) {
                        case l.g.SHARED_STORAGE_1TB:
                        case l.g.SHARED_STORAGE_5TB:
                        case l.g.SHARED_STORAGE_10TB:
                        case l.g.SHARED_STORAGE_25TB:
                        case l.g.SHARED_STORAGE_50TB:
                        case l.g.SHARED_STORAGE_100TB:
                        case l.g.SHARED_STORAGE_500TB:
                            t = E(e);
                            break;
                        default:
                            return ""
                    }
                    return i.a.t("pay.usagestatus.option.sharedstorage.desc_2", {
                        N: t
                    })
                },
                T = (d(c = {}, l.g.ACV400, i.a.t("gsaas.option.arcMessage")), d(c, l.g.ACV401, i.a.t("gsaas.option.arcMessage")), d(c, l.g.ACV500, i.a.t("gsaas.option.arcMail")), d(c, l.g.ACV501, i.a.t("gsaas.option.arcMail")), d(c, l.g.OCE101, i.a.t("gsaas.option.coedit")), d(c, l.g.OCE201, i.a.t("gsaas.option.coedit")), d(c, l.g.TXI01, i.a.t("gsaas.option.taxInvoice")), d(c, l.g.PLG00, i.a.t("gsaas.option.pledge")), d(c, l.g.PLG01, i.a.t("gsaas.option.pledge")), d(c, l.g.RSV00, i.a.t("gsaas.option.reservation")), d(c, l.g.RSV01, i.a.t("gsaas.option.reservation")), d(c, l.g.COC00, i.a.t("gsaas.option.corpCard")), d(c, l.g.COC01, i.a.t("gsaas.option.corpCard")), d(c, l.g.RECORDING_TRANS_SUMMARY_ONCE_CHARGE, i.a.t("clovanote.option.onetime")), d(c, l.g.RECORDING_TRANS_SUMMARY_MONTHLY_CHARGE, i.a.t("clovanote.option.monthly")), d(c, l.g.MESSAGE_ARCHIVING, i.a.t("pay.option.message-archive.lbl")), d(c, l.g.MAIL_ARCHIVING, i.a.t("pay.option.mail-archive.lbl")), d(c, l.g.DRIVE, i.a.t("pay.option.drive.lbl")), d(c, l.g.DRIVE_PLUS_STANDARD, i.a.t("gsaas.option.drivePlus")), d(c, l.g.DRIVE_PLUS_ADVANCED, i.a.t("gsaas.option.drivePlus")), d(c, l.g.CSTALK_S, i.a.t("cxtalk.product.name.s")), d(c, l.g.CSTALK_M, i.a.t("cxtalk.product.name.m")), d(c, l.g.CSTALK_L, i.a.t("cxtalk.product.name.l")), d(c, l.g.SHARED_STORAGE_1TB, i.a.t("pay.option.shared-storage.lbl")), d(c, l.g.SHARED_STORAGE_5TB, i.a.t("pay.option.shared-storage.lbl")), d(c, l.g.SHARED_STORAGE_10TB, i.a.t("pay.option.shared-storage.lbl")), d(c, l.g.SHARED_STORAGE_25TB, i.a.t("pay.option.shared-storage.lbl")), d(c, l.g.SHARED_STORAGE_50TB, i.a.t("pay.option.shared-storage.lbl")), d(c, l.g.SHARED_STORAGE_100TB, i.a.t("pay.option.shared-storage.lbl")), d(c, l.g.SHARED_STORAGE_500TB, i.a.t("pay.option.shared-storage.lbl")), d(c, l.g.BUSINESS_CONTACT_250K, i.a.t("pay.option.contact.lbl")), d(c, l.g.BUSINESS_CONTACT_500K, i.a.t("pay.option.contact.lbl")), d(c, l.g.BUSINESS_CONTACT_1500K, i.a.t("pay.option.contact.lbl")), d(c, l.g.BUSINESS_CONTACT_5000K, i.a.t("pay.option.contact.lbl")), d(c, l.g.TRANSITION_TIME_ADD_TYPE1_ONCE, i.a.t("ainote.option.onetime")), d(c, l.g.TRANSITION_TIME_ADD_TYPE1_MONTHLY, i.a.t("ainote.option.monthly")), d(c, l.g.TRANSITION_TIME_ADD_TYPE2_ONCE, i.a.t("ainote.option.montly.6000")), d(c, l.g.TRANSITION_TIME_ADD_TYPE2_MONTHLY, i.a.t("ainote.option.once.6000")), c),
                b = function(e) {
                    switch (e) {
                        case l.g.SHARED_STORAGE_1TB:
                        case l.g.SHARED_STORAGE_5TB:
                        case l.g.SHARED_STORAGE_10TB:
                        case l.g.SHARED_STORAGE_25TB:
                        case l.g.SHARED_STORAGE_50TB:
                        case l.g.SHARED_STORAGE_100TB:
                        case l.g.SHARED_STORAGE_500TB:
                            return g(e);
                        case l.g.BUSINESS_CONTACT_250K:
                        case l.g.BUSINESS_CONTACT_500K:
                        case l.g.BUSINESS_CONTACT_1500K:
                        case l.g.BUSINESS_CONTACT_5000K:
                            return _(e);
                        default:
                            return ""
                    }
                }
        },
        1744: function(e, t, a) {
            "use strict";
            a.d(t, "d", (function() {
                return _
            })), a.d(t, "b", (function() {
                return T
            })), a.d(t, "a", (function() {
                return b
            }));
            var n = a(0),
                r = a.n(n),
                o = a(140),
                c = a(141),
                i = a(69),
                l = a(52),
                s = a(175),
                u = a(4);

            function d(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, o, c, i = [],
                            l = !0,
                            s = !1;
                        try {
                            if (o = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                l = !1
                            } else
                                for (; !(l = (n = o.call(a)).done) && (i.push(n.value), i.length !== t); l = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!l && null != a.return && (c = a.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return i
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return m(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? m(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function m(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            var p = function(e, t, a, n) {
                    return new(a || (a = Promise))((function(r, o) {
                        function c(e) {
                            try {
                                l(n.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function i(e) {
                            try {
                                l(n.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function l(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof a ? t : new a((function(e) {
                                e(t)
                            }))).then(c, i)
                        }
                        l((n = n.apply(e, t || [])).next())
                    }))
                },
                f = function(e) {
                    return e.availableProductIds.some((function(e) {
                        return !Object(l.g)(e)
                    }))
                },
                E = Object(n.createContext)(null),
                _ = function() {
                    return Object(n.useContext)(E)
                },
                g = o.DateTime.local().setZone("UTC+9").plus({
                    days: 1
                }).toFormat("yyyy.MM.dd"),
                T = 1e6,
                b = 50;
            t.c = function(e) {
                var t = e.children,
                    a = d(Object(n.useState)(1), 2),
                    o = a[0],
                    m = a[1],
                    _ = d(Object(n.useState)([]), 2),
                    T = _[0],
                    b = _[1],
                    S = d(Object(n.useState)([]), 2),
                    A = S[0],
                    R = S[1],
                    O = d(Object(n.useState)([]), 2),
                    v = O[0],
                    N = O[1],
                    h = d(Object(n.useState)([]), 2),
                    I = h[0],
                    y = h[1],
                    C = d(Object(n.useState)([]), 2),
                    w = C[0],
                    D = C[1],
                    x = d(Object(n.useState)([]), 2),
                    k = x[0],
                    G = x[1],
                    j = d(Object(n.useState)([]), 2),
                    L = j[0],
                    P = j[1],
                    M = d(Object(n.useState)(null), 2),
                    V = M[0],
                    B = M[1],
                    U = d(Object(n.useState)([]), 2),
                    K = U[0],
                    H = U[1],
                    F = d(Object(n.useState)("IMMEDIATELY"), 2),
                    W = F[0],
                    Y = F[1],
                    X = d(Object(n.useState)(g), 2),
                    $ = X[0],
                    Z = X[1],
                    q = d(Object(n.useState)(i.e.ANNUAL), 2),
                    z = q[0],
                    J = q[1],
                    Q = d(Object(n.useState)(0), 2),
                    ee = Q[0],
                    te = Q[1],
                    ae = d(Object(n.useState)(1), 2),
                    ne = ae[0],
                    re = ae[1],
                    oe = d(Object(n.useState)(), 2),
                    ce = oe[0],
                    ie = oe[1],
                    le = d(Object(n.useState)([]), 2),
                    se = le[0],
                    ue = le[1],
                    de = d(Object(n.useState)(!1), 2),
                    me = de[0],
                    pe = de[1];

                function fe() {
                    return p(this, void 0, void 0, regeneratorRuntime.mark((function e() {
                        var t, a, n = this;
                        return regeneratorRuntime.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.prev = 0, pe(!0), R([]), N([]), y([]), D([]), G([]), s.a.show(), e.next = 10, i.g.getProductGroups();
                                case 10:
                                    return t = e.sent, b(t), t.forEach((function(e) {
                                        return p(n, void 0, void 0, regeneratorRuntime.mark((function t() {
                                            var a, n, r;
                                            return regeneratorRuntime.wrap((function(t) {
                                                for (;;) switch (t.prev = t.next) {
                                                    case 0:
                                                        return t.next = 2, i.g.getProductList(e.productGroupId);
                                                    case 2:
                                                        return a = t.sent.data.products, R((function(e) {
                                                            return e.concat(a.filter((function(e) {
                                                                var t = e.productId;
                                                                return !Object(l.g)(t) && ![u.f.AINOTE_ENTERPRISE, u.f.AINOTE_ENTERPRISE_TRIAL].includes(t)
                                                            })))
                                                        })), t.next = 6, i.g.getOptionProductDetails(e.productGroupId);
                                                    case 6:
                                                        return n = t.sent, y((function(e) {
                                                            return e.concat(n.filter(f).filter((function(e) {
                                                                var t = e.optionProductId;
                                                                return ![u.d.TRANSITION_TIME_ADD_TYPE2_ONCE, u.d.TRANSITION_TIME_ADD_TYPE2_MONTHLY].includes(t)
                                                            })))
                                                        })), t.next = 10, i.g.getOptionProductOrders(e.productGroupId);
                                                    case 10:
                                                        r = t.sent.optionProductOrders, G((function(e) {
                                                            return e.concat(r)
                                                        }));
                                                    case 12:
                                                    case "end":
                                                        return t.stop()
                                                }
                                            }), t)
                                        })))
                                    })), e.next = 15, i.g.getSubscriptions();
                                case 15:
                                    a = e.sent.data.subscriptions, P(a), a.forEach((function(e) {
                                        return p(n, void 0, void 0, regeneratorRuntime.mark((function t() {
                                            var a, n, r;
                                            return regeneratorRuntime.wrap((function(t) {
                                                for (;;) switch (t.prev = t.next) {
                                                    case 0:
                                                        return t.next = 2, i.g.getOptionProducts(e.subscriptionId);
                                                    case 2:
                                                        return n = t.sent, N((function(e) {
                                                            return e.concat(n)
                                                        })), t.next = 6, i.g.getSubscriptionOrder(e.subscriptionId).catch((function() {}));
                                                    case 6:
                                                        if (t.t1 = a = t.sent, t.t0 = null === t.t1, t.t0) {
                                                            t.next = 10;
                                                            break
                                                        }
                                                        t.t0 = void 0 === a;
                                                    case 10:
                                                        if (!t.t0) {
                                                            t.next = 14;
                                                            break
                                                        }
                                                        t.t2 = void 0, t.next = 15;
                                                        break;
                                                    case 14:
                                                        t.t2 = a.data;
                                                    case 15:
                                                        (r = t.t2) && D((function(e) {
                                                            return e.concat(r)
                                                        }));
                                                    case 17:
                                                    case "end":
                                                        return t.stop()
                                                }
                                            }), t)
                                        })))
                                    })), c.f.getUserCount().then((function(e) {
                                        var t = e.data,
                                            a = t.totalCount,
                                            n = t.deletedCount;
                                        te(a - n)
                                    })), c.f.getCounselorProductInfo().then((function(e) {
                                        ue(e)
                                    }));
                                case 20:
                                    return e.prev = 20, pe(!1), s.a.hide(), e.finish(20);
                                case 24:
                                case "end":
                                    return e.stop()
                            }
                        }), e, null, [
                            [0, , 20, 24]
                        ])
                    })))
                }
                var Ee = function() {
                    B(null), H([]), J(i.e.ANNUAL), re(1)
                };
                Object(n.useEffect)((function() {
                    fe()
                }), []);
                var _e = Object(n.useMemo)((function() {
                    return {
                        step: o,
                        productGroups: T,
                        products: A,
                        optionProducts: v,
                        optionProductDetails: I,
                        subscriptionOrders: w,
                        optionProductOrders: k,
                        subscriptions: L,
                        selectedBasicProduct: V,
                        setSelectedBasicProduct: B,
                        selectedOptionProduct: K,
                        setSelectedOptionProduct: H,
                        reservationType: W,
                        setReservationType: Y,
                        applyDate: $,
                        setApplyDate: Z,
                        planPeriod: z,
                        setPlanPeriod: J,
                        memberCount: ee,
                        licenseCount: ne,
                        setLicenseCount: re,
                        domainName: ce,
                        setDomainName: ie,
                        counselorProductInfo: se,
                        moveStep: function(e) {
                            var t = e;
                            e < 0 && (t = 0), e > 4 && (t = 4), m(t), 0 !== t && (2 !== o && 3 !== o || 4 !== t) || Ee()
                        },
                        reloadData: function() {
                            fe()
                        },
                        resetSelection: Ee,
                        isFetching: me
                    }
                }), [o, T, A, v, I, w, k, L, V, K, W, $, z, ee, ne, ce, se, me]);
                return r.a.createElement(E.Provider, {
                    value: _e
                }, t)
            }
        },
        1944: function(e, t, a) {
            "use strict";
            a.d(t, "a", (function() {
                return S
            })), a.d(t, "b", (function() {
                return A
            }));
            var n = a(0),
                r = a.n(n),
                o = a(7),
                c = a.n(o),
                i = a(139),
                l = a(31),
                s = a(46),
                u = a(176),
                d = a(69),
                m = a(44),
                p = a(15),
                f = a(175),
                E = a(2296),
                _ = a(2274);

            function g(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, o, c, i = [],
                            l = !0,
                            s = !1;
                        try {
                            if (o = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                l = !1
                            } else
                                for (; !(l = (n = o.call(a)).done) && (i.push(n.value), i.length !== t); l = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!l && null != a.return && (c = a.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return i
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return T(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? T(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function T(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            var b = function(e, t, a, n) {
                    return new(a || (a = Promise))((function(r, o) {
                        function c(e) {
                            try {
                                l(n.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function i(e) {
                            try {
                                l(n.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function l(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof a ? t : new a((function(e) {
                                e(t)
                            }))).then(c, i)
                        }
                        l((n = n.apply(e, t || [])).next())
                    }))
                },
                S = Object(n.createContext)({
                    checkDomainStatus: function() {
                        return !1
                    },
                    checkSuspendedOverDue: function() {
                        return !1
                    },
                    checkRegisteredPaymentMethod: function() {
                        return new Promise((function(e) {
                            return e(!1)
                        }))
                    },
                    openTermsAgreeLayer: function() {}
                }),
                A = function(e) {
                    var t = e.children,
                        a = Object(i.a)().t,
                        o = Object(l.h)(),
                        T = Object(p.e)().data,
                        A = T.isDomainUse,
                        R = T.domainStatusCode,
                        O = g(Object(n.useState)({
                            show: !1
                        }), 2),
                        v = O[0],
                        N = O[1],
                        h = g(Object(n.useState)(), 2),
                        I = h[0],
                        y = h[1],
                        C = g(Object(n.useState)(), 2),
                        w = C[0],
                        D = C[1],
                        x = Object(n.useCallback)((function(e) {
                            return !!A || (s.h.checkIsDomainChanging().then((function(t) {
                                t ? Object(m.a)((function(e, t) {
                                    return {
                                        title: a("domainSetting.alert.inProgress.title"),
                                        description: a("domainSetting.alert.inProgress.desc.wait"),
                                        onConfirm: t
                                    }
                                })) : N({
                                    show: !0,
                                    onComplete: e
                                })
                            })), !1)
                        }), [A, a]),
                        k = Object(n.useCallback)((function(e) {
                            return !w || "SUSPENDED_OVERDUE" !== w.status || (e ? e() : Object(m.a)((function(e) {
                                return {
                                    title: a("purchase.product.overdue.alert.title"),
                                    description: a("purchase.product.overdue.alert.desc"),
                                    onConfirm: function() {
                                        o.push("/billing/billing-history")
                                    },
                                    confirmLabel: a("usagestatus.common.btn.overdue"),
                                    onCancel: e
                                }
                            })), !1)
                        }), [w, o, a]),
                        G = Object(n.useCallback)((function() {
                            return b(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var t;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.next = 2, u.c.getPaymentMethod();
                                        case 2:
                                            if (t = e.sent, !c.a.isEmpty(t)) {
                                                e.next = 7;
                                                break
                                            }
                                            return Object(m.a)((function(e) {
                                                return {
                                                    title: a("purchase.products.paymentCheckAlert.title"),
                                                    description: a("purchase.products.paymentCheckAlert.desc"),
                                                    confirmLabel: a("purchase.products.paymentCheckAlert.btn"),
                                                    onConfirm: function() {
                                                        o.push("/billing/payment-management")
                                                    },
                                                    onCancel: e
                                                }
                                            })), e.abrupt("return", !1);
                                        case 7:
                                            return e.abrupt("return", !0);
                                        case 8:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        }), []),
                        j = function() {
                            return b(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var t, a, n, r, o;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.prev = 0, f.a.show(), e.t0 = Promise, e.next = 5, d.g.getSubscriptions();
                                        case 5:
                                            return e.t1 = e.sent.data.subscriptions, e.t2 = s.h.getPartnerRelation(), e.t3 = [e.t1, e.t2], e.next = 10, e.t0.all.call(e.t0, e.t3);
                                        case 10:
                                            return t = e.sent, a = g(t, 2), n = a[0], r = a[1].data, e.next = 16, Promise.all(n.map((function(e) {
                                                return d.g.getOptionProducts(e.subscriptionId)
                                            })));
                                        case 16:
                                            o = e.sent.reduce((function(e, t) {
                                                return e.concat(t)
                                            }), []), y({
                                                companyName: r.partner.companyName,
                                                subscriptions: n,
                                                optionProducts: o
                                            });
                                        case 18:
                                            return e.prev = 18, f.a.hide(), e.finish(18);
                                        case 21:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e, null, [
                                    [0, , 18, 21]
                                ])
                            })))
                        },
                        L = Object(n.useMemo)((function() {
                            return {
                                checkDomainStatus: x,
                                checkSuspendedOverDue: k,
                                checkRegisteredPaymentMethod: G,
                                openTermsAgreeLayer: j
                            }
                        }), [x, k, G]);
                    return Object(n.useEffect)((function() {
                        d.g.getCustomer().then((function(e) {
                            var t = e.data;
                            D(t)
                        }))
                    }), []), r.a.createElement(S.Provider, {
                        value: L
                    }, t, v && v.show && r.a.createElement(E.a, {
                        status: R,
                        onClose: function(e) {
                            N({
                                show: !1
                            }), v.onComplete && v.onComplete(e)
                        },
                        onNeedReloadDomains: function() {}
                    }), I && r.a.createElement(_.a, {
                        termsData: I,
                        onClose: function() {
                            return y(void 0)
                        }
                    }))
                }
        },
        1945: function(e, t, a) {
            "use strict";
            a.d(t, "c", (function() {
                return u
            })), a.d(t, "d", (function() {
                return d
            })), a.d(t, "a", (function() {
                return m
            })), a.d(t, "b", (function() {
                return p
            }));
            var n = a(10),
                r = a(31),
                o = a(69),
                c = a(44),
                i = a(175),
                l = a(4),
                s = function(e, t, a, n) {
                    return new(a || (a = Promise))((function(r, o) {
                        function c(e) {
                            try {
                                l(n.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function i(e) {
                            try {
                                l(n.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function l(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof a ? t : new a((function(e) {
                                e(t)
                            }))).then(c, i)
                        }
                        l((n = n.apply(e, t || [])).next())
                    }))
                };

            function u() {
                var e = this,
                    t = Object(r.h)();
                return function(a) {
                    return s(e, void 0, void 0, regeneratorRuntime.mark((function e() {
                        return regeneratorRuntime.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, o.g.getCustomer();
                                case 2:
                                    if ("SUSPENDED_OVERDUE" !== e.sent.data.status) {
                                        e.next = 7;
                                        break
                                    }
                                    return e.next = 6, Object(c.a)((function(e, r) {
                                        return {
                                            title: n.a.t("purchase.product.overdue.alert.title"),
                                            description: n.a.t("purchase.product.overdue.alert.desc"),
                                            confirmLabel: n.a.t("pay.usagestatus.dashboard.btn.pay"),
                                            onConfirm: function() {
                                                i.a.hide(), a ? a() : t.push("/billing/billing-history")
                                            },
                                            onCancel: r
                                        }
                                    }));
                                case 6:
                                    return e.abrupt("return", !1);
                                case 7:
                                    return e.abrupt("return", !0);
                                case 8:
                                case "end":
                                    return e.stop()
                            }
                        }), e)
                    })))
                }
            }
            var d = ["", n.a.t("common.cal.mon"), n.a.t("common.cal.tue"), n.a.t("common.cal.wed"), n.a.t("common.cal.thu"), n.a.t("common.cal.fri"), n.a.t("common.cal.sat"), n.a.t("common.cal.sun")],
                m = function(e) {
                    switch (e) {
                        case l.g.MESSAGE_ARCHIVING:
                            return ["pay.options.prod.archive_message.desc"];
                        case l.g.MAIL_ARCHIVING:
                            return ["pay.options.prod.archive_mail.desc"];
                        case l.g.DRIVE:
                            return ["pay.options.prod.drive.desc"];
                        case l.g.DRIVE_PLUS_STANDARD:
                        case l.g.DRIVE_PLUS_ADVANCED:
                            return ["gsaas.lw.driveplus.storage"];
                        case l.g.CSTALK_S:
                            return ["cxtalk.purchase.intro", "cxtalk.purchase.intro.s"];
                        case l.g.CSTALK_M:
                            return ["cxtalk.purchase.intro", "cxtalk.purchase.intro.m"];
                        case l.g.CSTALK_L:
                            return ["cxtalk.purchase.intro", "cxtalk.purchase.intro.l"];
                        case l.g.SHARED_STORAGE_1TB:
                        case l.g.SHARED_STORAGE_5TB:
                        case l.g.SHARED_STORAGE_10TB:
                        case l.g.SHARED_STORAGE_25TB:
                        case l.g.SHARED_STORAGE_50TB:
                        case l.g.SHARED_STORAGE_100TB:
                        case l.g.SHARED_STORAGE_500TB:
                            return ["pay.options.extend.storage.new.apply"];
                        case l.g.BUSINESS_CONTACT_250K:
                        case l.g.BUSINESS_CONTACT_500K:
                        case l.g.BUSINESS_CONTACT_1500K:
                        case l.g.BUSINESS_CONTACT_5000K:
                            return ["pay.options.extend.clients.new.apply"];
                        case l.g.TRANSITION_TIME_ADD_TYPE1_ONCE:
                            return ["ainote.option.desc"];
                        case l.g.TRANSITION_TIME_ADD_TYPE1_MONTHLY:
                            return ["ainote.option.monthly.desc"];
                        default:
                            return []
                    }
                },
                p = function(e) {
                    switch (e) {
                        case l.f.WORKS_STANDARD_TRIAL:
                            return l.f.WORKS_STANDARD;
                        case l.f.WORKS_ADVANCED_TRIAL:
                            return l.f.WORKS_ADVANCED;
                        case l.f.ROGER_STANDARD_TRIAL:
                            return l.f.ROGER_STANDARD;
                        case l.f.ROGER_ADVANCED_TRIAL:
                            return l.f.ROGER_ADVANCED;
                        case l.f.AINOTE_SOLO_TRIAL:
                            return l.f.AINOTE_SOLO;
                        case l.f.AINOTE_TEAM_TRIAL:
                            return l.f.AINOTE_TEAM;
                        case l.f.AINOTE_BUSINESS_TRIAL:
                            return l.f.AINOTE_BUSINESS;
                        case l.f.AINOTE_ENTERPRISE_TRIAL:
                            return l.f.AINOTE_ENTERPRISE
                    }
                    return null
                }
        },
        1979: function(e, t, a) {
            "use strict";
            a.d(t, "f", (function() {
                return p
            })), a.d(t, "d", (function() {
                return f
            })), a.d(t, "b", (function() {
                return E
            })), a.d(t, "c", (function() {
                return _
            })), a.d(t, "a", (function() {
                return g
            })), a.d(t, "e", (function() {
                return T
            })), a.d(t, "g", (function() {
                return b
            }));
            var n, r, o, c = a(10),
                i = (a(52), a(29)),
                l = a(6),
                s = a(4),
                u = a(1);

            function d(e) {
                return (d = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function m(e, t, a) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != d(e) || !e) return e;
                        var a = e[Symbol.toPrimitive];
                        if (void 0 !== a) {
                            var n = a.call(e, t || "default");
                            if ("object" != d(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == d(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: a,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = a, e
            }
            var p = function(e) {
                    switch (e) {
                        case s.e.WORKS:
                            return c.a.t("gsaas.lw.productIntro");
                        case s.e.ROGER:
                            return c.a.t("gsaas.roger.productIntro");
                        case s.e.NOTE_AI:
                            return c.a.t("gsaas.ainote.productIntro");
                        default:
                            return ""
                    }
                },
                f = function(e) {
                    var t = [];
                    switch (e.productGroupId) {
                        case s.e.WORKS:
                            t = [c.a.t("gsaas.lw.feature1"), c.a.t("gsaas.lw.feature2"), c.a.t("gsaas.lw.feature3"), c.a.t("gsaas.lw.feature4"), c.a.t("gsaas.lw.feature5")];
                            break;
                        case s.e.ROGER:
                            t = [c.a.t("gsaas.roger.feature1"), c.a.t("gsaas.roger.feature2"), c.a.t("gsaas.roger.feature3"), c.a.t("gsaas.roger.feature4"), c.a.t("gsaas.roger.feature5")];
                            break;
                        case s.e.NOTE_AI:
                            t = [c.a.t("gsaas.aitnote.feature1"), c.a.t("gsaas.aitnote.feature2"), c.a.t("gsaas.aitnote.feature3")];
                            break;
                        default:
                            t = []
                    }
                    return t
                },
                E = (m(n = {}, s.e.WORKS, "uico_lineworks_large"), m(n, u.c.WORKS_FREE, "uico_lineworks_large"), m(n, u.c.WORKS_STANDARD, "uico_lineworks_large"), m(n, u.c.WORKS_STANDARD_TRIAL, "uico_lineworks_large"), m(n, u.c.WORKS_ADVANCED, "uico_lineworks_large"), m(n, u.c.WORKS_ADVANCED_TRIAL, "uico_lineworks_large"), m(n, s.e.ROGER, "uico_roger_large"), m(n, u.c.ROGER_FREE, "uico_roger_large"), m(n, u.c.ROGER_STANDARD, "uico_roger_large"), m(n, u.c.ROGER_STANDARD_TRIAL, "uico_roger_large"), m(n, u.c.ROGER_ADVANCED, "uico_roger_large"), m(n, u.c.ROGER_ADVANCED_TRIAL, "uico_roger_large"), m(n, s.e.NOTE_AI, "uico_clovanote_large"), m(n, u.c.AINOTE_FREE, "uico_clovanote_large"), m(n, u.c.AINOTE_SOLO, "uico_clovanote_large"), m(n, u.c.AINOTE_SOLO_TRIAL, "uico_clovanote_large"), m(n, u.c.AINOTE_TEAM, "uico_clovanote_large"), m(n, u.c.AINOTE_TEAM_TRIAL, "uico_clovanote_large"), m(n, u.c.AINOTE_BUSINESS, "uico_clovanote_large"), m(n, u.c.AINOTE_BUSINESS_TRIAL, "uico_clovanote_large"), m(n, u.c.AINOTE_ENTERPRISE, "uico_clovanote_large"), m(n, u.c.AINOTE_ENTERPRISE_TRIAL, "uico_clovanote_large"), m(n, u.a.MAIL_ARCHIVING, "uico_mail_large"), m(n, u.a.MESSAGE_ARCHIVING, "uico_message_large"), m(n, u.a.DRIVE, "uico_drive_large"), m(n, u.a.CSTALK_S, "uico_cstalk_large"), m(n, u.a.CSTALK_M, "uico_cstalk_large"), m(n, u.a.CSTALK_L, "uico_cstalk_large"), m(n, u.a.SHARED_STORAGE, "uico_extrastorage_large"), m(n, u.a.BUSINESS_CONTACT, "uico_companycard_large"), n),
                _ = (m(r = {}, s.e.WORKS, "uico_lineworks_small"), m(r, u.c.WORKS_FREE, "uico_lineworks_small"), m(r, u.c.WORKS_STANDARD, "uico_lineworks_small"), m(r, u.c.WORKS_STANDARD_TRIAL, "uico_lineworks_small"), m(r, u.c.WORKS_ADVANCED, "uico_lineworks_small"), m(r, u.c.WORKS_ADVANCED_TRIAL, "uico_lineworks_small"), m(r, s.e.ROGER, "uico_roger_small"), m(r, u.c.ROGER_FREE, "uico_roger_small"), m(r, u.c.ROGER_STANDARD, "uico_roger_small"), m(r, u.c.ROGER_STANDARD_TRIAL, "uico_roger_small"), m(r, u.c.ROGER_ADVANCED, "uico_roger_small"), m(r, u.c.ROGER_ADVANCED_TRIAL, "uico_roger_small"), m(r, s.e.NOTE_AI, "uico_clovanote_small"), m(r, u.c.AINOTE_FREE, "uico_clovanote_small"), m(r, u.c.AINOTE_SOLO, "uico_clovanote_small"), m(r, u.c.AINOTE_SOLO_TRIAL, "uico_clovanote_small"), m(r, u.c.AINOTE_TEAM, "uico_clovanote_small"), m(r, u.c.AINOTE_TEAM_TRIAL, "uico_clovanote_small"), m(r, u.c.AINOTE_BUSINESS, "uico_clovanote_small"), m(r, u.c.AINOTE_BUSINESS_TRIAL, "uico_clovanote_small"), m(r, u.c.AINOTE_ENTERPRISE, "uico_clovanote_small"), m(r, u.c.AINOTE_ENTERPRISE_TRIAL, "uico_clovanote_small"), m(r, u.a.MAIL_ARCHIVING, "uico_mail_small"), m(r, u.a.MESSAGE_ARCHIVING, "uico_message_small"), m(r, u.a.DRIVE, "uico_drive_small"), m(r, u.a.CSTALK_S, "uico_cstalk_small"), m(r, u.a.CSTALK_M, "uico_cstalk_small"), m(r, u.a.CSTALK_L, "uico_cstalk_small"), m(r, u.a.SHARED_STORAGE, "uico_extrastorage_small"), m(r, u.a.BUSINESS_CONTACT, "uico_contact_small"), r),
                g = (m(o = {}, s.e.WORKS, "uico_lineworks"), m(o, u.c.WORKS_FREE, "uico_lineworks"), m(o, u.c.WORKS_STANDARD, "uico_lineworks"), m(o, u.c.WORKS_STANDARD_TRIAL, "uico_lineworks"), m(o, u.c.WORKS_ADVANCED, "uico_lineworks"), m(o, u.c.WORKS_ADVANCED_TRIAL, "uico_lineworks"), m(o, s.e.ROGER, "uico_roger"), m(o, u.c.ROGER_FREE, "uico_roger"), m(o, u.c.ROGER_STANDARD, "uico_roger"), m(o, u.c.ROGER_STANDARD_TRIAL, "uico_roger"), m(o, u.c.ROGER_ADVANCED, "uico_roger"), m(o, u.c.ROGER_ADVANCED_TRIAL, "uico_roger"), m(o, s.e.NOTE_AI, "uico_clovanote"), m(o, u.c.AINOTE_FREE, "uico_clovanote"), m(o, u.c.AINOTE_SOLO, "uico_clovanote"), m(o, u.c.AINOTE_SOLO_TRIAL, "uico_clovanote"), m(o, u.c.AINOTE_TEAM, "uico_clovanote"), m(o, u.c.AINOTE_TEAM_TRIAL, "uico_clovanote"), m(o, u.c.AINOTE_BUSINESS, "uico_clovanote"), m(o, u.c.AINOTE_BUSINESS_TRIAL, "uico_clovanote"), m(o, u.c.AINOTE_ENTERPRISE, "uico_clovanote"), m(o, u.c.AINOTE_ENTERPRISE_TRIAL, "uico_clovanote"), m(o, u.a.MAIL_ARCHIVING, "uico_mail"), m(o, u.a.MESSAGE_ARCHIVING, "uico_message"), m(o, u.a.DRIVE, "uico_drive"), m(o, u.a.CSTALK_S, "uico_cstalk"), m(o, u.a.CSTALK_M, "uico_cstalk"), m(o, u.a.CSTALK_L, "uico_cstalk"), m(o, u.a.SHARED_STORAGE, "uico_extrastorage"), m(o, u.a.BUSINESS_CONTACT, "uico_contact"), m(o, u.a.TRANSITION_TIME_ADD_TYPE1_ONCE, "uico_clovanote"), m(o, u.a.TRANSITION_TIME_ADD_TYPE1_MONTHLY, "uico_clovanote"), o),
                T = function(e) {
                    return "".concat(function() {
                        switch (e) {
                            case s.e.WORKS:
                                return "https://line-works.com/pricing/";
                            case s.e.ROGER:
                                return "".concat(l.a.GUIDE_DOCS_URL, "/bill-roger-plan");
                            case s.e.NOTE_AI:
                                return "https://line-works.com/products/ainote/";
                            default:
                                return ""
                        }
                    }())
                },
                b = function(e) {
                    switch (e) {
                        case s.e.WORKS:
                            return i.a.ENT_LINE_TAIWAN ? "https://line-works.com/tw/terms/platform/" : "".concat(l.a.GUIDE_DOCS_URL, "/adm_prc_lwterm");
                        case s.e.ROGER:
                            return "".concat(l.a.GUIDE_DOCS_URL, "/bill-confirm-terms");
                        case s.e.NOTE_AI:
                            return "".concat(l.a.GUIDE_DOCS_URL, "/adm_prc_anterm");
                        default:
                            return ""
                    }
                }
        },
        2137: function(e, t, a) {
            "use strict";
            var n = a(0),
                r = a.n(n),
                o = a(139),
                c = a(1692),
                i = a(215),
                l = a(1694),
                s = a(6),
                u = a(15),
                d = a(84),
                m = a(1735);

            function p(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, o, c, i = [],
                            l = !0,
                            s = !1;
                        try {
                            if (o = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                l = !1
                            } else
                                for (; !(l = (n = o.call(a)).done) && (i.push(n.value), i.length !== t); l = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!l && null != a.return && (c = a.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return i
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return f(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? f(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function f(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            var E = s.a.HOSTING_WHOIS_URL,
                _ = s.a.HOSTING_GABIA_URL,
                g = s.a.GUIDE_DOCS_URL;
            t.a = function(e) {
                var t = e.cnameHost,
                    a = e.cnameValue,
                    n = e.txtHost,
                    s = e.txtValue,
                    f = e.onClose,
                    T = e.onCheckOwnership,
                    b = e.ownershipConfirmed,
                    S = e.mxRecordDTO,
                    A = e.fromDomainSetting,
                    R = void 0 !== A && A,
                    O = e.domain,
                    v = Object(o.a)().t,
                    N = Object(d.b)(),
                    h = p(Object(m.a)("modal/:domain"), 1)[0],
                    I = Object(u.e)().data.region,
                    y = S.mxRecordHost,
                    C = Object.entries(S.mxRecordValue);
                return r.a.createElement(l.a, null, r.a.createElement(i.a, {
                    className: "ly_common ly_page ly_mxrecord",
                    onBlur: f
                }, r.a.createElement("h3", {
                    className: "tit"
                }, v("domain.addalias.btn.howtodomainownership")), r.a.createElement("div", {
                    className: "scroller"
                }, r.a.createElement("div", {
                    className: "inner"
                }, !R && r.a.createElement("div", {
                    className: "chk_domain"
                }, r.a.createElement("p", {
                    className: "status"
                }, v("domainownership.instruction.lbl.status"), " :", " ", r.a.createElement("em", null, v(b ? "domainownership.instruction.status.confirmed" : "domainownership.instruction.status.notconfirmed"))), r.a.createElement("p", {
                    className: "desc"
                }, v("domainownership.instruction.notify")), r.a.createElement("button", {
                    type: "button",
                    onClick: T
                }, v("domainownership.instruction.btn.check"))), r.a.createElement("div", {
                    className: "infor_svc"
                }, r.a.createElement("p", {
                    dangerouslySetInnerHTML: {
                        __html: v("domainownership.instruction.msg1", {
                            tobe_domainName: h.params.domain || O
                        })
                    }
                }), r.a.createElement("p", null, r.a.createElement(c.a, {
                    i18nKey: "domainownership.instruction.msg2"
                })))), r.a.createElement("ol", {
                    className: "step_box"
                }, r.a.createElement("li", null, r.a.createElement("em", {
                    className: "hd"
                }, "STEP 1"), r.a.createElement("p", null, v("domainownership.instruction.header.step1.tit")), "kr" === I && r.a.createElement("div", {
                    className: "hosts"
                }, r.a.createElement("button", {
                    type: "button",
                    className: "whois",
                    onClick: function() {
                        return N.open(E)
                    }
                }, r.a.createElement("span", null, v("domainownership.instruction.whois"))), r.a.createElement("button", {
                    type: "button",
                    className: "gabia",
                    onClick: function() {
                        return N.open(_)
                    }
                }, r.a.createElement("span", null, v("domainownership.instruction.gabia"))))), r.a.createElement("li", null, r.a.createElement("em", {
                    className: "hd"
                }, "STEP 2"), r.a.createElement("p", null, v("domainownership.instruction.header.step2.tit")), r.a.createElement("table", null, r.a.createElement("colgroup", null, r.a.createElement("col", {
                    className: "hosts"
                }), r.a.createElement("col", null), r.a.createElement("col", {
                    className: "last"
                })), r.a.createElement("thead", null, r.a.createElement("tr", null, r.a.createElement("th", {
                    scope: "col"
                }, v("domainownership.instruction.mxinfo.lbl.host")), r.a.createElement("th", {
                    scope: "col"
                }, v("domainownership.instruction.mxinfo.lbl.mxrecord")), r.a.createElement("th", {
                    scope: "col"
                }, v("domainownership.instruction.mxinfo.lbl.priority")))), r.a.createElement("tbody", null, C.map((function(e, t) {
                    var a = p(e, 2),
                        n = a[0],
                        o = a[1];
                    return r.a.createElement("tr", {
                        key: t
                    }, r.a.createElement("td", {
                        title: v("domainownership.instruction.mxinfo.lbl.host")
                    }, y || v("domainownership.instruction.blank")), r.a.createElement("td", {
                        title: v("domainownership.instruction.mxinfo.lbl.mxrecord")
                    }, o), r.a.createElement("td", {
                        title: v("domainownership.instruction.mxinfo.lbl.priority")
                    }, n))
                })))), r.a.createElement("ul", {
                    className: "desc"
                }, r.a.createElement("li", null, v("domainownership.instruction.mxinfo.tip0")), r.a.createElement("li", null, v("domainownership.instruction.mxinfo.tip1"), " ", v("domainownership.instruction.mxinfo.tip2")), r.a.createElement("li", null, v("domainownership.instruction.mxinfo.tip3")))), r.a.createElement("li", null, r.a.createElement("em", {
                    className: "hd"
                }, "STEP 3"), r.a.createElement("p", null, v("domainownership.instruction.header.step3.tit")), r.a.createElement("p", {
                    className: "desc"
                }, v("domainownership.instruction.header.step3.desc"), r.a.createElement("br", null), v("domainownership.instruction.header.step3.desc2"))), r.a.createElement("li", {
                    className: "other_record"
                }, r.a.createElement("p", {
                    className: "tip"
                }, v("domainownership.instruction.txtcname1")), r.a.createElement("p", {
                    className: "desc"
                }, v("domainownership.instruction.txtcname2")), r.a.createElement("table", null, r.a.createElement("colgroup", null, r.a.createElement("col", {
                    className: "hosts"
                }), r.a.createElement("col", null)), r.a.createElement("thead", null, r.a.createElement("tr", null, r.a.createElement("th", {
                    scope: "col"
                }, v("domainownership.instruction.mxinfo.lbl.host")), r.a.createElement("th", {
                    scope: "col"
                }, v("domainownership.instruction.txtcname3")))), r.a.createElement("tbody", null, r.a.createElement("tr", null, r.a.createElement("td", {
                    title: v("domainownership.instruction.mxinfo.lbl.host")
                }, n || v("domainownership.instruction.blank")), r.a.createElement("td", {
                    title: v("domainownership.instruction.txtcname3")
                }, s)))), r.a.createElement("table", null, r.a.createElement("colgroup", null, r.a.createElement("col", {
                    className: "hosts"
                }), r.a.createElement("col", null)), r.a.createElement("thead", null, r.a.createElement("tr", null, r.a.createElement("th", {
                    scope: "col"
                }, v("domainownership.instruction.mxinfo.lbl.host")), r.a.createElement("th", {
                    scope: "col"
                }, v("cname.layer.example.lbl.record")))), r.a.createElement("tbody", null, r.a.createElement("tr", null, r.a.createElement("td", {
                    title: v("domainownership.instruction.mxinfo.lbl.host")
                }, t), r.a.createElement("td", {
                    title: v("cname.layer.example.lbl.record")
                }, a)))), r.a.createElement("p", {
                    className: "help"
                }, v("domainownership.instruction.help_1"), r.a.createElement(d.a, {
                    href: "".concat(g, "/adm-setdomain-do-help"),
                    className: "link"
                }, v("domainownership.instruction.help_2")), v("domainownership.instruction.help_3"))))), r.a.createElement("button", {
                    type: "button",
                    className: "btn_close",
                    onClick: f
                }, v("common.close"))))
            }
        },
        2173: function(e, t, a) {
            "use strict";
            var n = a(0),
                r = a.n(n),
                o = a(214),
                c = a(21),
                i = a.n(c),
                l = a(10),
                s = a(31),
                u = a(1944),
                d = a(1707),
                m = a(1979),
                p = a(1744),
                f = a(37);

            function E(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, o, c, i = [],
                            l = !0,
                            s = !1;
                        try {
                            if (o = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                l = !1
                            } else
                                for (; !(l = (n = o.call(a)).done) && (i.push(n.value), i.length !== t); l = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!l && null != a.return && (c = a.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return i
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return _(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? _(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function _(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            var g = function(e, t, a, n) {
                return new(a || (a = Promise))((function(r, o) {
                    function c(e) {
                        try {
                            l(n.next(e))
                        } catch (e) {
                            o(e)
                        }
                    }

                    function i(e) {
                        try {
                            l(n.throw(e))
                        } catch (e) {
                            o(e)
                        }
                    }

                    function l(e) {
                        var t;
                        e.done ? r(e.value) : (t = e.value, t instanceof a ? t : new a((function(e) {
                            e(t)
                        }))).then(c, i)
                    }
                    l((n = n.apply(e, t || [])).next())
                }))
            };
            t.a = function(e) {
                var t = e.title,
                    a = e.data,
                    c = Object(s.h)(),
                    _ = 33.3 * (a.length <= 3 ? 0 : a.length - 3),
                    T = E(Object(n.useState)(0), 2),
                    b = T[0],
                    S = T[1],
                    A = Object(p.d)(),
                    R = Object(n.useContext)(u.a),
                    O = R.checkSuspendedOverDue,
                    v = R.checkRegisteredPaymentMethod;
                return r.a.createElement(r.a.Fragment, null, r.a.createElement("div", {
                    className: "sub_header"
                }, r.a.createElement("h4", {
                    className: "sub_title"
                }, t)), r.a.createElement("div", {
                    className: "option_product_recommend"
                }, r.a.createElement("div", {
                    className: "card_cover",
                    style: {
                        transform: "translateX(".concat(-b, "%)")
                    }
                }, a.map((function(e) {
                    return r.a.createElement("div", {
                        className: "product_card"
                    }, r.a.createElement("div", {
                        className: "inner_cover"
                    }, r.a.createElement("div", {
                        className: "title_cover"
                    }, r.a.createElement(o.b, {
                        className: i()("title", m.c[e]),
                        onClick: Object(f.a)((function() {
                            return g(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                var a;
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            if (t.t0 = O(), !t.t0) {
                                                t.next = 5;
                                                break
                                            }
                                            return t.next = 4, v();
                                        case 4:
                                            t.t0 = t.sent;
                                        case 5:
                                            if (!t.t0) {
                                                t.next = 8;
                                                break
                                            }
                                            c.replace({
                                                pathname: "/billing/apply-product/".concat(e),
                                                state: {
                                                    productGroupId: e
                                                }
                                            }), null === (a = null == A ? void 0 : A.moveStep) || void 0 === a || a.call(A, 1);
                                        case 8:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })))
                        }))
                    }, d.d[e])), r.a.createElement("p", {
                        className: "description"
                    }, Object(m.f)(e))))
                }))), a.length > 3 && r.a.createElement("div", {
                    className: "card_navigation"
                }, r.a.createElement("button", {
                    type: "button",
                    className: i()("btn_prev_nav", {
                        disabled: b <= 0
                    }),
                    onClick: function() {
                        b > 0 && S((function(e) {
                            return e - 33.3
                        }))
                    }
                }, r.a.createElement("i", {
                    className: "blind"
                }, l.a.t("common.prev"))), r.a.createElement("button", {
                    type: "button",
                    className: i()("btn_next_nav", {
                        disabled: b >= _
                    }),
                    onClick: function() {
                        b < _ && S((function(e) {
                            return e + 33.3
                        }))
                    }
                }, r.a.createElement("i", {
                    className: "blind"
                }, l.a.t("common.next"))))))
            }
        },
        2195: function(e, t, a) {
            "use strict";
            var n = a(0),
                r = a.n(n),
                o = a(214),
                c = a(7),
                i = a.n(c),
                l = a(140),
                s = a(139),
                u = a(1692),
                d = a(31),
                m = a(141),
                p = a(69),
                f = a(215),
                E = a(1694),
                _ = a(1758),
                g = a(44),
                T = a(109),
                b = a(78),
                S = a(1704),
                A = a(1707),
                R = a(1744),
                O = Object(T.b)((function(e) {
                    var t = e.subscription,
                        a = e.newLicenseCount,
                        n = e.applyDate,
                        c = e.onClose,
                        i = Object(s.a)().t;
                    return r.a.createElement(E.a, null, r.a.createElement(f.a, {
                        className: "ly_common ly_product_plan"
                    }, r.a.createElement("h3", {
                        className: "tit"
                    }, i("license.addreduce.title", {
                        productName: A.d[t.productId]
                    })), r.a.createElement("p", {
                        className: "desc"
                    }, i("license.add.confirm.desc")), r.a.createElement("div", {
                        className: "scroller"
                    }, r.a.createElement("div", {
                        className: "summary_box"
                    }, r.a.createElement("dl", null, r.a.createElement("dt", {
                        className: "title"
                    }, i("current.licensenum")), r.a.createElement("dd", {
                        className: "value"
                    }, r.a.createElement("span", {
                        className: "text_cover"
                    }, r.a.createElement(u.a, {
                        i18nKey: "add.licensenum.value",
                        values: {
                            licensenum: Object(S.a)(t.licenseCount)
                        }
                    }))), r.a.createElement("dt", {
                        className: "title"
                    }, i("add.licensenum")), r.a.createElement("dd", {
                        className: "value"
                    }, r.a.createElement("span", {
                        className: "text_cover"
                    }, r.a.createElement("strong", {
                        className: "point_blue"
                    }, "+", " ", r.a.createElement(u.a, {
                        i18nKey: "add.licensenum.value",
                        values: {
                            licensenum: Object(S.a)(a)
                        }
                    })))), r.a.createElement("dt", {
                        className: "title"
                    }, i("totalLicense")), r.a.createElement("dd", {
                        className: "value"
                    }, r.a.createElement(u.a, {
                        i18nKey: "add.licensenum.value",
                        values: {
                            licensenum: Object(S.a)(t.licenseCount + a)
                        }
                    })), r.a.createElement("dt", {
                        className: "title"
                    }, i("applieddate")), r.a.createElement("dd", {
                        className: "value"
                    }, n)))), r.a.createElement("div", {
                        className: "btn_box"
                    }, r.a.createElement(o.d, {
                        label: i("common.cancel"),
                        onClick: function() {
                            return c(!1)
                        }
                    }), r.a.createElement(o.d, {
                        label: i("common.confirm"),
                        type: "contained",
                        onClick: function() {
                            return c(!0)
                        }
                    }))))
                }));

            function v(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, o, c, i = [],
                            l = !0,
                            s = !1;
                        try {
                            if (o = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                l = !1
                            } else
                                for (; !(l = (n = o.call(a)).done) && (i.push(n.value), i.length !== t); l = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!l && null != a.return && (c = a.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return i
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return N(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? N(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function N(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            var h = function(e, t, a, n) {
                    return new(a || (a = Promise))((function(r, o) {
                        function c(e) {
                            try {
                                l(n.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function i(e) {
                            try {
                                l(n.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function l(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof a ? t : new a((function(e) {
                                e(t)
                            }))).then(c, i)
                        }
                        l((n = n.apply(e, t || [])).next())
                    }))
                },
                I = "yyyy.MM.dd",
                y = l.DateTime.local().setZone("UTC+9"),
                C = y.plus({
                    days: 1
                }).toFormat(I),
                w = Object(T.b)((function(e) {
                    var t = e.subscription,
                        a = e.subscriptionOrders,
                        c = e.onClose,
                        T = e.onClickPay,
                        N = Object(s.a)().t,
                        w = Object(d.h)(),
                        D = i.a.isEmpty(a) ? null : l.DateTime.fromFormat(null == a ? void 0 : a.applyDate, "yyyy-MM-dd").toFormat(I),
                        x = v(Object(n.useState)(!0), 2),
                        k = x[0],
                        G = x[1],
                        j = v(Object(n.useState)(0), 2),
                        L = j[0],
                        P = j[1],
                        M = v(Object(n.useState)(0), 2),
                        V = M[0],
                        B = M[1],
                        U = v(Object(n.useState)((null == a ? void 0 : a.licenseCount) ? null == a ? void 0 : a.licenseCount.toString() : "0"), 2),
                        K = U[0],
                        H = U[1],
                        F = v(Object(n.useState)(D || C), 2),
                        W = F[0],
                        Y = F[1],
                        X = (null == t ? void 0 : t.planEndDate) ? l.DateTime.fromFormat(null == t ? void 0 : t.planEndDate, "yyyy-MM-dd").toFormat(I) : void 0,
                        $ = v(Object(n.useState)(D ? "RESERVATION" : "IMMEDIATELY"), 2),
                        Z = $[0],
                        q = $[1],
                        z = Object(b.f)(t.productId) || Object(b.k)(t.productId);
                    return Object(n.useEffect)((function() {
                        h(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                            var t, a, n, r;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.prev = 0, e.next = 3, m.f.getUserCount();
                                    case 3:
                                        return t = e.sent.data, a = t.totalCount, n = t.deletedCount, e.next = 8, p.g.getIAMmemberMaxCount();
                                    case 8:
                                        r = e.sent, P(a - n), B(r || 0);
                                    case 11:
                                        return e.prev = 11, G(!1), e.finish(11);
                                    case 14:
                                    case "end":
                                        return e.stop()
                                }
                            }), e, null, [
                                [0, , 11, 14]
                            ])
                        })))
                    }), []), k ? null : r.a.createElement(E.a, null, r.a.createElement(f.a, {
                        className: "ly_common ly_product_plan"
                    }, r.a.createElement("h3", {
                        className: "tit"
                    }, N("license.addreduce.title", {
                        productName: A.d[t.productId]
                    })), r.a.createElement("div", {
                        className: "scroller"
                    }, r.a.createElement("div", {
                        className: "summary_box"
                    }, r.a.createElement("dl", null, r.a.createElement("dt", {
                        className: "title"
                    }, N("current.licensenum")), r.a.createElement("dd", {
                        className: "value"
                    }, r.a.createElement("span", {
                        className: "text_cover"
                    }, r.a.createElement(u.a, {
                        i18nKey: "current.licensenum.value",
                        values: {
                            licensenum: Object(S.a)(t.licenseCount),
                            membernum: Object(S.a)(L || 0)
                        },
                        components: [r.a.createElement("strong", {
                            className: "point_blue"
                        })]
                    }))), r.a.createElement("dt", {
                        className: "title form_title"
                    }, N("add.licensenum")), r.a.createElement("dd", {
                        className: "value"
                    }, r.a.createElement("div", {
                        className: "lwds_tf_cover"
                    }, r.a.createElement("strong", null, "+"), r.a.createElement(o.j, {
                        value: K,
                        onChange: function(e) {
                            var t = e.target.value || 0;
                            isFinite(t) && ("0" === (t = t.toString()) || t.includes(".") || (t = t.replace(/^0+/, "")), H(t))
                        },
                        disabled: !i.a.isEmpty(a)
                    }), " ", r.a.createElement(u.a, {
                        i18nKey: "add.licensenum.value.unit"
                    }))), r.a.createElement("dt", {
                        className: "title"
                    }, N("applieddate")), r.a.createElement("dd", {
                        className: "value"
                    }, r.a.createElement(o.m, {
                        label: N("purchase.products.panel.set.startDate.immed"),
                        checked: "IMMEDIATELY" === Z,
                        onChange: function() {
                            return q("IMMEDIATELY")
                        }
                    }), r.a.createElement("div", {
                        className: "sub_option"
                    }, r.a.createElement(o.m, {
                        label: N("purchase.products.panel.set.startDate.reserv"),
                        checked: "RESERVATION" === Z,
                        onChange: function() {
                            return q("RESERVATION")
                        },
                        disabled: z
                    }), r.a.createElement(_.a, {
                        value: W,
                        format: I,
                        onChange: function(e) {
                            return Y(e)
                        },
                        minValue: C,
                        maxValue: X,
                        showTodayButton: !1,
                        disabled: "RESERVATION" !== Z
                    })), "ADD_LICENSE" === a.type && r.a.createElement(o.m, {
                        label: N("purchase.products.inuse.swtchPaidRes.layer.resCancelBtn"),
                        checked: "CANCEL" === Z,
                        onChange: function() {
                            return q("CANCEL")
                        }
                    })))), r.a.createElement("ul", {
                        className: "lw_note_list"
                    }, r.a.createElement("li", null, N("free.trial.license.immediate.guide")), r.a.createElement("li", null, N("licenseReserv.desc1")), r.a.createElement("li", null, N("licenseReserv.desc2")), r.a.createElement("li", null, N("LicenseReserv.desc3")))), r.a.createElement("div", {
                        className: "btn_box"
                    }, r.a.createElement(o.d, {
                        label: N("common.cancel"),
                        onClick: function() {
                            return c()
                        }
                    }), r.a.createElement(o.d, {
                        label: N("common.confirm"),
                        type: "contained",
                        disabled: a && "RESERVATION" === Z && D === W || ["IMMEDIATELY", "RESERVATION"].includes(Z) && "0" === K,
                        onClick: function() {
                            return h(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if ("CANCEL" !== Z) {
                                                e.next = 8;
                                                break
                                            }
                                            if (i.a.isEmpty(a)) {
                                                e.next = 6;
                                                break
                                            }
                                            return e.next = 4, p.g.deleteSubscriptionOrders(a.subscriptionId);
                                        case 4:
                                            return e.next = 6, Object(g.c)({
                                                type: "confirm",
                                                title: N("licenseadd.reserv.cancel"),
                                                onConfirm: function() {
                                                    c(!0), g.c.close()
                                                }
                                            });
                                        case 6:
                                            e.next = 24;
                                            break;
                                        case 8:
                                            return e.next = 10, p.g.getCustomer();
                                        case 10:
                                            if ("SUSPENDED_OVERDUE" !== e.sent.data.status) {
                                                e.next = 13;
                                                break
                                            }
                                            return e.abrupt("return", Object(g.a)((function(e, t) {
                                                return {
                                                    title: N("licenseManage.licenseAdd.alert"),
                                                    description: N("licenseManage.licenseAdd.alert.desc"),
                                                    confirmLabel: N("pay.usagestatus.dashboard.btn.pay"),
                                                    onConfirm: function() {
                                                        T && T(), w.push("/billing/billing-history")
                                                    },
                                                    onCancel: t
                                                }
                                            })));
                                        case 13:
                                            if (!(Object(b.c)(t.productId) && t.licenseCount + Number(K) > R.b)) {
                                                e.next = 15;
                                                break
                                            }
                                            return e.abrupt("return", Object(g.a)({
                                                title: N("licenseinput.alert"),
                                                description: N("licenseinput.alert.desc.common", {
                                                    n: Object(S.a)(R.b)
                                                })
                                            }));
                                        case 15:
                                            if (!Object(b.j)(t.productId)) {
                                                e.next = 20;
                                                break
                                            }
                                            if (!(t.licenseCount + Number(K) > V)) {
                                                e.next = 18;
                                                break
                                            }
                                            return e.abrupt("return", Object(g.a)({
                                                title: N("licenseinput.alert"),
                                                description: N("licenseinput.alert.desc.common", {
                                                    n: Object(S.a)(V)
                                                })
                                            }));
                                        case 18:
                                            if (!(Object(b.f)(t.productId) && t.licenseCount + Number(K) > 30)) {
                                                e.next = 20;
                                                break
                                            }
                                            return e.abrupt("return", Object(g.a)((function(e, a) {
                                                return {
                                                    title: N("purchase.products.checkout.error", {
                                                        productName: A.d[t.productId]
                                                    }),
                                                    description: N("free.license.max.over.alert.desc"),
                                                    onConfirm: a
                                                }
                                            })));
                                        case 20:
                                            if (i.a.isEmpty(a) || !["START_PAID_SERVICE", "CANCEL"].includes(a.type) || "RESERVATION" !== Z) {
                                                e.next = 22;
                                                break
                                            }
                                            return e.abrupt("return", Object(g.a)({
                                                title: N("licenseadd.block.alert"),
                                                description: N("licenseadd.block.alert.desc")
                                            }));
                                        case 22:
                                            return e.next = 24, O.open({
                                                subscription: t,
                                                newLicenseCount: Number(K),
                                                applyDate: "IMMEDIATELY" === Z ? y.toFormat(I) : W,
                                                onClose: function(e) {
                                                    return h(void 0, void 0, void 0, regeneratorRuntime.mark((function n() {
                                                        return regeneratorRuntime.wrap((function(n) {
                                                            for (;;) switch (n.prev = n.next) {
                                                                case 0:
                                                                    if (!e) {
                                                                        n.next = 21;
                                                                        break
                                                                    }
                                                                    if (n.prev = 1, "IMMEDIATELY" !== Z) {
                                                                        n.next = 5;
                                                                        break
                                                                    }
                                                                    return n.next = 5, p.g.addLicense(t.subscriptionId, Number(K));
                                                                case 5:
                                                                    if ("RESERVATION" !== Z) {
                                                                        n.next = 13;
                                                                        break
                                                                    }
                                                                    if (i.a.isEmpty(a)) {
                                                                        n.next = 11;
                                                                        break
                                                                    }
                                                                    return n.next = 9, p.g.changeSubscriptionOrders(a.subscriptionId, l.DateTime.fromFormat(W, I).toFormat("yyyy-MM-dd"));
                                                                case 9:
                                                                    n.next = 13;
                                                                    break;
                                                                case 11:
                                                                    return n.next = 13, p.g.createSubscriptionOrders(t.subscriptionId, "ADD_LICENSE", l.DateTime.fromFormat(W, I).toFormat("yyyy-MM-dd"), t.productId, t.plan, Number(K));
                                                                case 13:
                                                                    return n.next = 15, Object(g.c)({
                                                                        type: "confirm",
                                                                        title: N("licenseadd.success"),
                                                                        onConfirm: function() {
                                                                            c(!0), g.c.close()
                                                                        }
                                                                    });
                                                                case 15:
                                                                    n.next = 21;
                                                                    break;
                                                                case 17:
                                                                    return n.prev = 17, n.t0 = n.catch(1), n.next = 21, Object(g.a)({
                                                                        title: N("common.exception.tit"),
                                                                        description: N("common.exception.desc")
                                                                    });
                                                                case 21:
                                                                    O.close();
                                                                case 22:
                                                                case "end":
                                                                    return n.stop()
                                                            }
                                                        }), n, null, [
                                                            [1, 17]
                                                        ])
                                                    })))
                                                }
                                            });
                                        case 24:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        }
                    }))))
                }));
            t.a = w
        },
        2274: function(e, t, a) {
            "use strict";
            var n = a(0),
                r = a.n(n),
                o = a(214),
                c = a(10),
                i = a(139),
                l = a(1692),
                s = a(69),
                u = a(52),
                d = a(215),
                m = a(1694),
                p = a(1752),
                f = a(44),
                E = a(175),
                _ = a(84),
                g = a(4),
                T = a(217),
                b = a(65),
                S = a(78),
                A = a(2018),
                R = a(2106),
                O = a(1707),
                v = a(1930);

            function N(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, o, c, i = [],
                            l = !0,
                            s = !1;
                        try {
                            if (o = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                l = !1
                            } else
                                for (; !(l = (n = o.call(a)).done) && (i.push(n.value), i.length !== t); l = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!l && null != a.return && (c = a.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return i
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return h(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? h(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function h(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            var I = function(e, t, a, n) {
                return new(a || (a = Promise))((function(r, o) {
                    function c(e) {
                        try {
                            l(n.next(e))
                        } catch (e) {
                            o(e)
                        }
                    }

                    function i(e) {
                        try {
                            l(n.throw(e))
                        } catch (e) {
                            o(e)
                        }
                    }

                    function l(e) {
                        var t;
                        e.done ? r(e.value) : (t = e.value, t instanceof a ? t : new a((function(e) {
                            e(t)
                        }))).then(c, i)
                    }
                    l((n = n.apply(e, t || [])).next())
                }))
            };
            t.a = function(e) {
                var t = e.termsData,
                    a = e.onClose,
                    h = Object(i.a)().t,
                    y = Object(_.b)(),
                    C = t.companyName,
                    w = t.subscriptions,
                    D = t.optionProducts,
                    x = Object(n.useRef)([]),
                    k = N(Object(n.useState)([]), 2),
                    G = k[0],
                    j = k[1],
                    L = N(Object(n.useState)(!1), 2),
                    P = L[0],
                    M = L[1],
                    V = N(Object(n.useState)(!1), 2),
                    B = V[0],
                    U = V[1];
                Object(n.useEffect)((function() {
                    w.forEach((function(e) {
                        e.status === s.f.BEFORE_CUSTOMER_AGREE && x.current.push(e.productId)
                    })), D.forEach((function(e) {
                        e.optionProductId === g.d.COC && "BEFORE_CUSTOMER_AGREE" === e.status && x.current.push(g.d.COC), e.optionProductId === g.d.TXI && "BEFORE_CUSTOMER_AGREE" === e.status && x.current.push(g.d.TXI)
                    }))
                }), [w, D]);
                var K = function(e) {
                        var t = e.response.data,
                            a = void 0 === t ? {} : t;
                        Object(f.c)((function(t) {
                            return {
                                title: r.a.createElement(r.a.Fragment, null, c.a.t("common.exception.tit"), r.a.createElement("br", null), c.a.t("common.exception.desc")),
                                description: "(".concat(a.message || e.toString(), ")"),
                                onConfirm: t
                            }
                        }))
                    },
                    H = function() {
                        var e;
                        if (G.includes(g.d.TXI)) {
                            var t = null === (e = w.find((function(e) {
                                var t;
                                return e.subscriptionId === (null === (t = D.find((function(e) {
                                    return e.optionProductId === g.d.TXI
                                }))) || void 0 === t ? void 0 : t.subscriptionId)
                            }))) || void 0 === e ? void 0 : e.productId;
                            j((function(e) {
                                return e.filter((function(e) {
                                    return e !== t && e !== g.d.TXI
                                }))
                            }))
                        } else U(!0)
                    },
                    F = function() {
                        var e;
                        if (G.includes(g.d.COC)) {
                            var t = null === (e = w.find((function(e) {
                                var t;
                                return e.subscriptionId === (null === (t = D.find((function(e) {
                                    return e.optionProductId === g.d.COC
                                }))) || void 0 === t ? void 0 : t.subscriptionId)
                            }))) || void 0 === e ? void 0 : e.productId;
                            j((function(e) {
                                return e.filter((function(e) {
                                    return e !== t && e !== g.d.COC
                                }))
                            }))
                        } else M(!0)
                    };
                return r.a.createElement(r.a.Fragment, null, r.a.createElement(m.a, null, r.a.createElement(d.a, {
                    className: "ly_common ly_page ly_terms_agree"
                }, r.a.createElement("h3", {
                    className: "tit"
                }, r.a.createElement(l.a, {
                    i18nKey: "additional.agree.layer.title"
                })), r.a.createElement("div", {
                    className: "btn_box"
                }, r.a.createElement(o.d, {
                    type: "contained",
                    label: h("additional.agree.layer.agree"),
                    onClick: function() {
                        return I(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                            var t;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return E.a.show(), e.prev = 1, t = [], w.forEach((function(e) {
                                            e.status === s.f.BEFORE_CUSTOMER_AGREE && G.includes(e.productId) && Object(S.a)(e.productId) === T.a.approval.productGroupId && t.push((function() {
                                                return s.g.agreeSubscriptions(e.subscriptionId)
                                            }))
                                        })), w.forEach((function(e) {
                                            e.status === s.f.BEFORE_CUSTOMER_AGREE && G.includes(e.productId) && Object(S.a)(e.productId) !== T.a.approval.productGroupId && t.push((function() {
                                                return s.g.agreeSubscriptions(e.subscriptionId)
                                            }))
                                        })), D.forEach((function(e) {
                                            "BEFORE_CUSTOMER_AGREE" === e.status && G.includes(e.optionProductId) && t.push((function() {
                                                return s.g.agreeOptionProducts(e.subscriptionId, e.optionProductId)
                                            }))
                                        })), e.next = 8, p.a.serial(t);
                                    case 8:
                                        e.next = 14;
                                        break;
                                    case 10:
                                        return e.prev = 10, e.t0 = e.catch(1), K(e.t0), e.abrupt("return");
                                    case 14:
                                        return e.prev = 14, E.a.hide(), e.finish(14);
                                    case 17:
                                        return e.next = 19, Object(f.c)((function(e) {
                                            return {
                                                type: "confirm",
                                                title: c.a.t("additionalAgree.alert.done.title"),
                                                description: c.a.t("additionalAgree.alert.done.desc"),
                                                onConfirm: e
                                            }
                                        }));
                                    case 19:
                                        return e.next = 21, window.location.reload();
                                    case 21:
                                    case "end":
                                        return e.stop()
                                }
                            }), e, null, [
                                [1, 10, 14, 17]
                            ])
                        })))
                    },
                    disabled: x.current.some((function(e) {
                        return !G.includes(e)
                    }))
                })), r.a.createElement("div", {
                    className: "scroller"
                }, r.a.createElement("p", {
                    className: "desc"
                }, r.a.createElement(l.a, {
                    i18nKey: "additional.agree.layer.productApply.desc",
                    values: {
                        companyName: C
                    },
                    components: [r.a.createElement("strong", {
                        key: 0
                    })]
                })), r.a.createElement("div", {
                    className: "terms_list_box"
                }, r.a.createElement("ul", {
                    className: "terms_list"
                }, w.length > 0 && w.sort((function(e, t) {
                    var a, n;
                    return (null !== (a = u.b[Object(S.a)(e.productId)]) && void 0 !== a ? a : -1) - (null !== (n = u.b[Object(S.a)(t.productId)]) && void 0 !== n ? n : 0)
                })).map((function(e) {
                    return e.status === s.f.BEFORE_CUSTOMER_AGREE || D.some((function(t) {
                        return t.subscriptionId === e.subscriptionId && "BEFORE_CUSTOMER_AGREE" === t.status
                    })) ? r.a.createElement("li", {
                        key: e.subscriptionId
                    }, r.a.createElement("div", {
                        className: "item_cover"
                    }, r.a.createElement(o.e, {
                        label: r.a.createElement(l.a, {
                            i18nKey: "additional.agree.layer.products",
                            values: {
                                productName: O.d[e.productId]
                            },
                            components: [r.a.createElement("span", {
                                className: "require"
                            })]
                        }),
                        disabled: x.current.includes(g.d.TXI) && !x.current.includes(b.a.approvalStandard.productId) && !x.current.includes(b.a.approvalTrial.productId) && [b.a.approvalStandard.productId, b.a.approvalTrial.productId].includes(e.productId) || x.current.includes(g.d.COC) && !x.current.includes(b.a.financeStandard.productId) && !x.current.includes(b.a.financeTrial.productId) && [b.a.financeStandard.productId, b.a.financeTrial.productId].includes(e.productId),
                        checked: G.includes(e.productId) || x.current.includes(g.d.TXI) && !x.current.includes(b.a.approvalStandard.productId) && !x.current.includes(b.a.approvalTrial.productId) && [b.a.approvalStandard.productId, b.a.approvalTrial.productId].includes(e.productId) || x.current.includes(g.d.COC) && !x.current.includes(b.a.financeStandard.productId) && !x.current.includes(b.a.financeTrial.productId) && [b.a.financeStandard.productId, b.a.financeTrial.productId].includes(e.productId),
                        onChange: function(t) {
                            if (t.target.checked) {
                                if (D.some((function(t) {
                                        return t.subscriptionId === e.subscriptionId && t.optionProductId === g.d.TXI && "BEFORE_CUSTOMER_AGREE" === t.status
                                    }))) return void U(!0);
                                if (D.some((function(t) {
                                        return t.subscriptionId === e.subscriptionId && t.optionProductId === g.d.COC && "BEFORE_CUSTOMER_AGREE" === t.status
                                    }))) return void M(!0);
                                j((function(t) {
                                    return t.concat(e.productId)
                                }))
                            } else j((function(t) {
                                return D.some((function(t) {
                                    return t.subscriptionId === e.subscriptionId && t.optionProductId === g.d.TXI && "BEFORE_CUSTOMER_AGREE" === t.status
                                })) ? t.filter((function(t) {
                                    return t !== e.productId && t !== g.d.TXI
                                })) : D.some((function(t) {
                                    return t.subscriptionId === e.subscriptionId && t.optionProductId === g.d.COC && "BEFORE_CUSTOMER_AGREE" === t.status
                                })) ? t.filter((function(t) {
                                    return t !== e.productId && t !== g.d.COC
                                })) : t.filter((function(t) {
                                    return t !== e.productId
                                }))
                            }))
                        }
                    }), r.a.createElement(o.d, {
                        size: "small",
                        label: h("additional.agree.layer.fullText"),
                        onClick: function() {
                            var t = v.a[Object(S.a)(e.productId)];
                            y.open(t)
                        }
                    })), D.some((function(t) {
                        return t.subscriptionId === e.subscriptionId && t.optionProductId === g.d.TXI && "BEFORE_CUSTOMER_AGREE" === t.status
                    })) && r.a.createElement("ul", null, r.a.createElement("li", null, r.a.createElement("div", {
                        className: "item_cover"
                    }, r.a.createElement("span", {
                        className: "lwds_checkbox_cover",
                        onClick: H
                    }, r.a.createElement("input", {
                        type: "checkbox",
                        className: "lwds_checkbox",
                        id: "taxInvoiceTerm",
                        checked: G.includes(g.d.TXI),
                        onClick: function(e) {
                            e.preventDefault(), e.stopPropagation()
                        }
                    }), r.a.createElement("label", {
                        htmlFor: "taxInvoiceTerm"
                    }, r.a.createElement(l.a, {
                        i18nKey: "additionalAgree.taxInvoice"
                    }))), r.a.createElement(o.d, {
                        size: "small",
                        label: h("additional.agree.layer.fullText"),
                        onClick: function() {
                            return U(!0)
                        }
                    })))), D.some((function(t) {
                        return t.subscriptionId === e.subscriptionId && t.optionProductId === g.d.COC && "BEFORE_CUSTOMER_AGREE" === t.status
                    })) && r.a.createElement("ul", null, r.a.createElement("li", null, r.a.createElement("div", {
                        className: "item_cover"
                    }, r.a.createElement("span", {
                        className: "lwds_checkbox_cover",
                        onClick: F
                    }, r.a.createElement("input", {
                        type: "checkbox",
                        className: "lwds_checkbox",
                        id: "corpCardTerm",
                        checked: G.includes(g.d.COC),
                        onClick: function(e) {
                            e.preventDefault(), e.stopPropagation()
                        }
                    }), r.a.createElement("label", {
                        htmlFor: "corpCardTerm"
                    }, r.a.createElement(l.a, {
                        i18nKey: "additionalAgree.corpCard"
                    }))), r.a.createElement(o.d, {
                        size: "small",
                        label: h("additional.agree.layer.fullText"),
                        onClick: function() {
                            return M(!0)
                        }
                    }))))) : null
                }))))), r.a.createElement("button", {
                    type: "button",
                    className: "btn_close",
                    onClick: function() {
                        a()
                    }
                }, h("common.close")))), P && r.a.createElement(A.a, {
                    onClose: function(e) {
                        var t;
                        if (e) {
                            if (!G.includes(g.d.COC)) {
                                var a = null === (t = w.find((function(e) {
                                    var t;
                                    return e.subscriptionId === (null === (t = D.find((function(e) {
                                        return e.optionProductId === g.d.COC
                                    }))) || void 0 === t ? void 0 : t.subscriptionId)
                                }))) || void 0 === t ? void 0 : t.productId;
                                j((function(e) {
                                    return e.concat(a ? [g.d.COC, a] : g.d.COC)
                                }))
                            }
                        } else j((function(e) {
                            return e.filter((function(e) {
                                return e !== b.a.financeStandard.productId && e !== b.a.financeTrial.productId && e !== g.d.COC
                            }))
                        }));
                        M(!1)
                    }
                }), B && r.a.createElement(R.a, {
                    onClose: function(e) {
                        var t;
                        if (e) {
                            if (!G.includes(g.d.TXI)) {
                                var a = null === (t = w.find((function(e) {
                                    var t;
                                    return e.subscriptionId === (null === (t = D.find((function(e) {
                                        return e.optionProductId === g.d.TXI
                                    }))) || void 0 === t ? void 0 : t.subscriptionId)
                                }))) || void 0 === t ? void 0 : t.productId;
                                j((function(e) {
                                    return e.concat(a ? [g.d.TXI, a] : g.d.TXI)
                                }))
                            }
                        } else j((function(e) {
                            return e.filter((function(e) {
                                return e !== b.a.approvalStandard.productId && e !== b.a.approvalTrial.productId && e !== g.d.TXI
                            }))
                        }));
                        U(!1)
                    }
                }))
            }
        },
        2296: function(e, t, a) {
            "use strict";
            var n = a(0),
                r = a.n(n),
                o = a(214),
                c = a(10),
                i = a(139),
                l = a(1692),
                s = a(46),
                u = a(215),
                d = a(1694),
                m = a(28),
                p = a(29),
                f = a(110),
                E = a(44),
                _ = a(6),
                g = a(15),
                T = a(84),
                b = a(1735);

            function S(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, o, c, i = [],
                            l = !0,
                            s = !1;
                        try {
                            if (o = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                l = !1
                            } else
                                for (; !(l = (n = o.call(a)).done) && (i.push(n.value), i.length !== t); l = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!l && null != a.return && (c = a.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return i
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return A(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? A(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function A(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            var R = function(e) {
                    var t = e.cnameHost,
                        a = e.cnameValue,
                        n = e.txtHost,
                        o = e.txtValue,
                        c = e.onClose,
                        s = e.mxRecordDTO,
                        m = e.domain,
                        p = Object(i.a)().t,
                        f = S(Object(b.a)("modal/:domain"), 1)[0],
                        E = s.mxRecordHost,
                        _ = Object.entries(s.mxRecordValue);
                    return r.a.createElement(d.a, null, r.a.createElement(u.a, {
                        className: "ly_common ly_page ly_mxrecord",
                        onBlur: c
                    }, r.a.createElement("h3", {
                        className: "tit"
                    }, p("domain_setting_status")), r.a.createElement("div", {
                        className: "scroller"
                    }, r.a.createElement("div", {
                        className: "inner"
                    }, r.a.createElement("p", {
                        className: "txt"
                    }, p("domain_setting_title_help", {
                        domainName: m
                    })), r.a.createElement("div", {
                        className: "chk_domain"
                    }, r.a.createElement("p", {
                        className: "status"
                    }, r.a.createElement("em", null, p("pay.upgrade.domainownership.status"))), r.a.createElement("p", {
                        className: "desc"
                    }, p("pay.upgrade.domainownership.status_desc"))), r.a.createElement("div", {
                        className: "infor_domain"
                    }, r.a.createElement("h4", {
                        className: "hd"
                    }, p("pay.upgrade.domainownership.step_tit")), r.a.createElement("p", {
                        dangerouslySetInnerHTML: {
                            __html: p("domainownership.instruction.msg1", {
                                tobe_domainName: f.params.domain || m
                            })
                        }
                    }), r.a.createElement("p", {
                        className: "desc"
                    }, r.a.createElement(l.a, {
                        i18nKey: "domainownership.instruction.msg2"
                    })))), r.a.createElement("ol", {
                        className: "step_box"
                    }, r.a.createElement("li", null, r.a.createElement("em", {
                        className: "hd"
                    }, p("pay.upgrade.domainownership.step1")), r.a.createElement("p", null, p("pay.upgrade.domainownership.step1_tit"))), r.a.createElement("li", null, r.a.createElement("em", {
                        className: "hd"
                    }, p("pay.upgrade.domainownership.step2")), r.a.createElement("p", null, p("pay.upgrade.domainownership.step2_tit")), r.a.createElement("p", {
                        className: "desc"
                    }, p("pay.upgrade.domainownership.step2_subtit"))), r.a.createElement("li", null, r.a.createElement("em", {
                        className: "hd"
                    }, p("pay.upgrade.domainownership.step3")), r.a.createElement("p", null, p("domainownership.instruction.header.step3.tit")), r.a.createElement("p", {
                        className: "desc"
                    }, p("pay.upgrade.domainownership.step3_subtit")), r.a.createElement("table", null, r.a.createElement("colgroup", null, r.a.createElement("col", {
                        className: "hosts"
                    }), r.a.createElement("col", null), r.a.createElement("col", {
                        className: "last"
                    })), r.a.createElement("thead", null, r.a.createElement("tr", null, r.a.createElement("th", {
                        scope: "col"
                    }, p("domainownership.instruction.mxinfo.lbl.host")), r.a.createElement("th", {
                        scope: "col"
                    }, p("domainownership.instruction.mxinfo.lbl.mxrecord")), r.a.createElement("th", {
                        scope: "col"
                    }, p("domainownership.instruction.mxinfo.lbl.priority")))), r.a.createElement("tbody", null, _.map((function(e, t) {
                        var a = S(e, 2),
                            n = a[0],
                            o = a[1];
                        return r.a.createElement("tr", {
                            key: t
                        }, r.a.createElement("td", {
                            title: p("domainownership.instruction.mxinfo.lbl.host")
                        }, E || p("domainownership.instruction.blank")), r.a.createElement("td", {
                            title: p("domainownership.instruction.mxinfo.lbl.mxrecord")
                        }, o), r.a.createElement("td", {
                            title: p("domainownership.instruction.mxinfo.lbl.priority")
                        }, n))
                    }))))), r.a.createElement("li", null, r.a.createElement("p", {
                        className: "txt spacing"
                    }, r.a.createElement("i", {
                        className: "ico_alert2"
                    }), p("domainownership.instruction.txtcname1")), r.a.createElement("p", {
                        className: "txt"
                    }, p("domainownership.instruction.txtcname2")), r.a.createElement("table", null, r.a.createElement("colgroup", null, r.a.createElement("col", {
                        className: "hosts"
                    }), r.a.createElement("col", null)), r.a.createElement("thead", null, r.a.createElement("tr", null, r.a.createElement("th", {
                        scope: "col"
                    }, p("domainownership.instruction.mxinfo.lbl.host")), r.a.createElement("th", {
                        scope: "col"
                    }, p("domainownership.instruction.txtcname3")))), r.a.createElement("tbody", null, r.a.createElement("tr", null, r.a.createElement("td", {
                        title: p("domainownership.instruction.mxinfo.lbl.host")
                    }, n || p("domainownership.instruction.blank")), r.a.createElement("td", {
                        title: p("domainownership.instruction.txtcname3")
                    }, o)))), r.a.createElement("table", null, r.a.createElement("colgroup", null, r.a.createElement("col", {
                        className: "hosts"
                    }), r.a.createElement("col", null)), r.a.createElement("thead", null, r.a.createElement("tr", null, r.a.createElement("th", {
                        scope: "col"
                    }, p("domainownership.instruction.mxinfo.lbl.host")), r.a.createElement("th", {
                        scope: "col"
                    }, p("cname.layer.example.lbl.record")))), r.a.createElement("tbody", null, r.a.createElement("tr", null, r.a.createElement("td", {
                        title: p("domainownership.instruction.mxinfo.lbl.host")
                    }, t), r.a.createElement("td", {
                        title: p("cname.layer.example.lbl.record")
                    }, a)))), r.a.createElement("ul", {
                        className: "desc"
                    }, r.a.createElement("li", null, p("domainownership.instruction.mxinfo.tip1")), r.a.createElement("li", null, p("domainownership.instruction.mxinfo.tip3")))), r.a.createElement("li", null, r.a.createElement("em", {
                        className: "hd"
                    }, p("pay.upgrade.domainownership.step4")), r.a.createElement("p", null, p("pay.upgrade.domainownership.step4_tit")), r.a.createElement("p", {
                        className: "desc"
                    }, p("pay.upgrade.domainownership.step4_subtit"))), r.a.createElement("li", null, r.a.createElement("em", {
                        className: "hd"
                    }, p("pay.upgrade.domainownership.step5")), r.a.createElement("p", null, p("domainownership.instruction.step5")), r.a.createElement("p", {
                        className: "desc"
                    }, p("pay.upgrade.domainownership.step5_subtit1"), r.a.createElement("br", null), p("pay.upgrade.domainownership.step5_subtit2"))))), r.a.createElement("button", {
                        type: "button",
                        className: "btn_close",
                        onClick: c
                    }, p("common.close"))))
                },
                O = a(2137),
                v = a(1998),
                N = a(37);

            function h(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, o, c, i = [],
                            l = !0,
                            s = !1;
                        try {
                            if (o = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                l = !1
                            } else
                                for (; !(l = (n = o.call(a)).done) && (i.push(n.value), i.length !== t); l = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!l && null != a.return && (c = a.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return i
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return I(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? I(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function I(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            var y = function(e, t, a, n) {
                    return new(a || (a = Promise))((function(r, o) {
                        function c(e) {
                            try {
                                l(n.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function i(e) {
                            try {
                                l(n.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function l(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof a ? t : new a((function(e) {
                                e(t)
                            }))).then(c, i)
                        }
                        l((n = n.apply(e, t || [])).next())
                    }))
                },
                C = [{
                    id: "domain_not_owned",
                    label: c.a.t("domainSetting.layer.own.n")
                }, {
                    id: "domain_owned",
                    label: c.a.t("domainSetting.layer.own.y")
                }],
                w = function(e) {
                    return "".concat(e, ".").concat(v.a[0])
                };
            t.a = function(e) {
                var t = e.status,
                    a = e.onClose,
                    c = e.onNeedReloadDomains,
                    b = Object(i.a)().t,
                    S = Object(g.e)().data,
                    A = S.domain,
                    I = S.isGsaas,
                    D = S.isPartnerClient,
                    x = S.isMultiDomain,
                    k = h(Object(n.useState)("domain_not_owned"), 2),
                    G = k[0],
                    j = k[1],
                    L = h(Object(n.useState)(), 2),
                    P = L[0],
                    M = L[1],
                    V = h(Object(n.useState)(!1), 2),
                    B = V[0],
                    U = V[1],
                    K = h(Object(n.useState)(A), 2),
                    H = K[0],
                    F = K[1],
                    W = h(Object(n.useState)(""), 2),
                    Y = W[0],
                    X = W[1],
                    $ = h(Object(n.useState)(!1), 2),
                    Z = $[0],
                    q = $[1],
                    z = Object(T.b)(),
                    J = function() {
                        return y(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                            var t;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        t = 0,
                                            function e() {
                                                return y(void 0, void 0, void 0, regeneratorRuntime.mark((function a() {
                                                    var n, r;
                                                    return regeneratorRuntime.wrap((function(a) {
                                                        for (;;) switch (a.prev = a.next) {
                                                            case 0:
                                                                return n = A + (t > 0 ? "0".concat(t) : ""), a.next = 3, s.h.validateNewDomain(w(n), I || p.a.ENT_LINE).then((function() {
                                                                    return n
                                                                })).catch((function() {
                                                                    return (t += 1) > 9 ? A : null
                                                                }));
                                                            case 3:
                                                                (r = a.sent) ? F(r): e();
                                                            case 5:
                                                            case "end":
                                                                return a.stop()
                                                        }
                                                    }), a)
                                                })))
                                            }();
                                    case 3:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    };
                Object(n.useEffect)((function() {
                    J()
                }), []), Object(n.useEffect)((function() {
                    "domain_owned" === G && F(""), "domain_not_owned" === G && (M(void 0), J()), q(!1)
                }), [G]), Object(n.useEffect)((function() {
                    X("")
                }), [H]);
                var Q = function() {
                    return y(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                        var t;
                        return regeneratorRuntime.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    if (!Y) {
                                        e.next = 2;
                                        break
                                    }
                                    return e.abrupt("return");
                                case 2:
                                    if (H && H.trim()) {
                                        e.next = 4;
                                        break
                                    }
                                    return e.abrupt("return", X(b("domainSetting.layer.inlineAlert.required")));
                                case 4:
                                    if ("domain_owned" !== G) {
                                        e.next = 9;
                                        break
                                    }
                                    if (!(H.length > 50)) {
                                        e.next = 7;
                                        break
                                    }
                                    return e.abrupt("return", X(b("domainSetting.layer.inlineAlert.unavailable")));
                                case 7:
                                    if (H.includes(".")) {
                                        e.next = 9;
                                        break
                                    }
                                    return e.abrupt("return", X(r.a.createElement(l.a, {
                                        i18nKey: p.a.ENT_NAVER ? "domain.inline.alert.invalid.format" : "domain.inline.alert.invalid.format.jp"
                                    })));
                                case 9:
                                    if ("domain_not_owned" !== G) {
                                        e.next = 12;
                                        break
                                    }
                                    if (!(H.length < 2 || H.length > 22)) {
                                        e.next = 12;
                                        break
                                    }
                                    return e.abrupt("return", X(b("unavailable.domain.format.alert")));
                                case 12:
                                    if (t = "domain_not_owned" === G ? w(H) : H, /^[a-z0-9-.]+$/.test(t)) {
                                        e.next = 15;
                                        break
                                    }
                                    return e.abrupt("return", X(b("domainSetting.layer.inlineAlert.invalidLetter")));
                                case 15:
                                    if (!/(^[-.])|([-.]$)/.test(t)) {
                                        e.next = 17;
                                        break
                                    }
                                    return e.abrupt("return", X(b("domainSetting.layer.inlineAlert.invalidFormat")));
                                case 17:
                                    if (!x) {
                                        e.next = 24;
                                        break
                                    }
                                    return e.next = 20, s.h.checkDomainOccupied(t);
                                case 20:
                                    if (!e.sent.data) {
                                        e.next = 24;
                                        break
                                    }
                                    throw X(r.a.createElement(l.a, {
                                        i18nKey: p.a.ENT_NAVER ? "domainSetting.layer.overlap.error" : "domainSetting.layer.inlineAlert.corporateGroup",
                                        components: [r.a.createElement(o.b, {
                                            className: "link",
                                            onClick: Object(N.a)((function() {
                                                z.open(p.a.ENT_NAVER ? "".concat(_.a.GUIDE_DOCS_URL, "/adm-bldo-inline-hc") : "".concat(_.a.SUPPORT_URL, "/adminInquiry"))
                                            }))
                                        })]
                                    })), new Error(b("domainSetting.layer.overlap.error"));
                                case 24:
                                    return e.next = 26, s.h.validateNewDomain(t, I || p.a.ENT_LINE).then((function() {
                                        q(!0)
                                    })).catch((function(e) {
                                        throw X(e.message), e
                                    }));
                                case 26:
                                    return e.next = 28, s.h.checkDomainAuthForUpgrade(t).then((function(e) {
                                        "domain_owned" === G && M(e)
                                    }));
                                case 28:
                                case "end":
                                    return e.stop()
                            }
                        }), e)
                    })))
                };
                return r.a.createElement(d.a, null, r.a.createElement(u.a, {
                    className: "ly_common ly_page ly_domain_setting"
                }, r.a.createElement("h3", {
                    className: "tit"
                }, p.a.ENT_NAVER ? b("domainSetting.layer.title") : b("domain_setting_status")), r.a.createElement("div", {
                    className: "btn_box"
                }, "domain_not_owned" === G && r.a.createElement(r.a.Fragment, null, r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn",
                    onClick: function() {
                        return a(!1)
                    }
                }, b("common.cancel")), r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_point",
                    disabled: !!Y || !Z,
                    onClick: function() {
                        return y(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (H && !Y && Z) {
                                            e.next = 2;
                                            break
                                        }
                                        return e.abrupt("return");
                                    case 2:
                                        return e.next = 4, s.h.checkIsDomainChanging();
                                    case 4:
                                        if (!e.sent) {
                                            e.next = 8;
                                            break
                                        }
                                        return e.next = 8, Object(E.a)((function(e, t) {
                                            return {
                                                title: b("domainSetting.alert.inProgress.title"),
                                                description: b("domainSetting.alert.inProgress.desc.wait"),
                                                onConfirm: t
                                            }
                                        }));
                                    case 8:
                                        return e.next = 10, s.h.changeGroupToDomain("".concat(H, ".").concat(v.a[0])).then((function() {
                                            return y(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                                return regeneratorRuntime.wrap((function(e) {
                                                    for (;;) switch (e.prev = e.next) {
                                                        case 0:
                                                            return e.next = 2, Object(E.c)({
                                                                type: "confirm",
                                                                title: b("domainSetting.alert.done.title"),
                                                                description: p.a.ENT_NAVER ? void 0 : b("domainOwnership.checkSuccess.desc"),
                                                                onConfirm: function() {
                                                                    p.a.ENT_NAVER ? Object(f.d)() : (E.c.close(), a(!0))
                                                                }
                                                            });
                                                        case 2:
                                                        case "end":
                                                            return e.stop()
                                                    }
                                                }), e)
                                            })))
                                        })).catch((function() {
                                            return y(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                                return regeneratorRuntime.wrap((function(e) {
                                                    for (;;) switch (e.prev = e.next) {
                                                        case 0:
                                                            return e.next = 2, Object(E.a)((function(e, t) {
                                                                return {
                                                                    title: b("common.exception.tit"),
                                                                    description: b("common.exception.desc"),
                                                                    onConfirm: t
                                                                }
                                                            }));
                                                        case 2:
                                                        case "end":
                                                            return e.stop()
                                                    }
                                                }), e)
                                            })))
                                        }));
                                    case 10:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    }
                }, b("domainSetting.layer.btn.done"))), "domain_owned" === G && r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_point",
                    disabled: !!Y || !Z,
                    onClick: function() {
                        return y(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                            var t;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (H && !Y && Z && P) {
                                            e.next = 2;
                                            break
                                        }
                                        return e.abrupt("return");
                                    case 2:
                                        return e.next = 4, s.h.checkDomainAuthForUpgrade(H);
                                    case 4:
                                        if (t = e.sent, t.isValid) {
                                            e.next = 9;
                                            break
                                        }
                                        return e.next = 9, Object(E.a)((function(e, t) {
                                            return {
                                                title: b("domainSetting.alert.unidentifiedOwnership.title"),
                                                description: b("domainSetting.alert.unidentifiedOwnership.desc"),
                                                onConfirm: t
                                            }
                                        }));
                                    case 9:
                                        return e.next = 11, s.h.changeGroupToDomain(H).then((function() {
                                            return y(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                                return regeneratorRuntime.wrap((function(e) {
                                                    for (;;) switch (e.prev = e.next) {
                                                        case 0:
                                                            return e.next = 2, Object(E.c)({
                                                                type: "confirm",
                                                                title: p.a.ENT_NAVER ? b("domainSetting.alert.done.title") : b("domainOwnership.checkSuccess.title"),
                                                                description: p.a.ENT_NAVER ? void 0 : b("domainOwnership.checkSuccess.desc"),
                                                                onConfirm: function() {
                                                                    p.a.ENT_NAVER ? Object(f.d)() : (E.c.close(), a(!0))
                                                                }
                                                            });
                                                        case 2:
                                                        case "end":
                                                            return e.stop()
                                                    }
                                                }), e)
                                            })))
                                        })).catch((function() {
                                            return y(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                                return regeneratorRuntime.wrap((function(e) {
                                                    for (;;) switch (e.prev = e.next) {
                                                        case 0:
                                                            return e.next = 2, Object(E.a)((function(e, t) {
                                                                return {
                                                                    title: b("common.exception.tit"),
                                                                    description: b("common.exception.desc"),
                                                                    onConfirm: t
                                                                }
                                                            }));
                                                        case 2:
                                                        case "end":
                                                            return e.stop()
                                                    }
                                                }), e)
                                            })))
                                        }));
                                    case 11:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    }
                }, b("domainSetting.layer.btn.ownership"))), r.a.createElement("div", {
                    className: "scroller"
                }, p.a.ENT_NAVER ? r.a.createElement("p", {
                    className: "txt"
                }, b("domainSetting.layer.desc.groupName")) : r.a.createElement(r.a.Fragment, null, r.a.createElement("p", {
                    className: "txt"
                }, r.a.createElement(l.a, {
                    i18nKey: "domain_setting_title_JP",
                    values: {
                        product: "Advanced"
                    },
                    components: [r.a.createElement("strong", null)]
                })), "domain_not_owned" === G && r.a.createElement("p", {
                    className: "txt"
                }, b("domain_setting_title_JP_2"))), r.a.createElement("div", {
                    className: "doamin_check_cover"
                }, r.a.createElement(o.n, {
                    options: C,
                    selectedId: G,
                    onSelect: function(e) {
                        return j(e.id)
                    }
                }), r.a.createElement("div", {
                    className: "domain_input"
                }, r.a.createElement("span", {
                    className: "text_cover"
                }, b("common.id"), "@"), r.a.createElement(o.j, {
                    value: H,
                    placeholder: p.a.ENT_NAVER || "domain_not_owned" === G ? "ex. mydomain" : "ex. lineworks.com",
                    status: Y ? "invalid" : "none",
                    message: Y,
                    onChange: function(e) {
                        var t = e.currentTarget;
                        F(t.value)
                    },
                    onKeyDown: function(e) {
                        return 13 === e.keyCode && Q()
                    }
                }), "domain_not_owned" === G && r.a.createElement("span", {
                    className: "text_cover"
                }, ".".concat(v.a[0])), r.a.createElement(o.d, {
                    label: b("common.confirm"),
                    onClick: function() {
                        return Q()
                    }
                }))), r.a.createElement("ul", {
                    className: "lw_note_list"
                }, r.a.createElement("li", null, b("domain_not_owned" === G ? "domainSetting.layer.desc.provided" : "domainSetting.layer.desc.own")), r.a.createElement("li", null, b("domain_not_owned" === G ? "domainSetting.layer.desc.byWorks" : "domainSetting.layer.desc.authRequired")), r.a.createElement("li", null, b("domainSetting.layer.desc.reLogin")), r.a.createElement("li", null, b("domainSetting.layer.desc.wait")), !D && r.a.createElement("li", null, r.a.createElement(l.a, {
                    i18nKey: "domainSetting.layer.desc.helpCenter",
                    components: [r.a.createElement(o.b, {
                        onClick: Object(N.a)((function() {
                            z.open(p.a.ENT_NAVER ? "".concat(_.a.GUIDE_DOCS_URL, "/adm-bldoset-hc") : "".concat(_.a.GUIDE_DOCS_URL, "/bill-setdomain-faq"))
                        }))
                    })]
                }))), "domain_owned" === G && P && r.a.createElement("div", {
                    className: "record_cover"
                }, r.a.createElement("p", {
                    className: "note"
                }, b("domainSetting.layer.desc.ownership"), " ", r.a.createElement(o.b, {
                    onClick: Object(N.a)((function() {
                        U(!0)
                    }))
                }, b("domainSetting.layer.btn.help"))), r.a.createElement("table", {
                    className: "tb_record_value"
                }, r.a.createElement("thead", null, r.a.createElement("tr", null, r.a.createElement("th", null, b("pay.upgrade.domainownership.hostname")), r.a.createElement("th", null, b("pay.upgrade.domainownership.txtrecord")))), r.a.createElement("tbody", null, r.a.createElement("tr", null, r.a.createElement("td", null, (null == P ? void 0 : P.txtHost) || b("domainSetting.layer.hostname.empty")), r.a.createElement("td", null, r.a.createElement("span", {
                    className: "text_cover"
                }, (null == P ? void 0 : P.txtValue) || ""))))), r.a.createElement("table", {
                    className: "tb_record_value"
                }, r.a.createElement("thead", null, r.a.createElement("tr", null, r.a.createElement("th", null, b("pay.upgrade.domainownership.hostname")), r.a.createElement("th", null, b("cname.layer.example.lbl.record")))), r.a.createElement("tbody", null, r.a.createElement("tr", null, r.a.createElement("td", null, (null == P ? void 0 : P.cnameHost) || b("domainSetting.layer.hostname.empty")), r.a.createElement("td", null, r.a.createElement("span", {
                    className: "text_cover"
                }, (null == P ? void 0 : P.cnameValue) || ""))))))), r.a.createElement("button", {
                    type: "button",
                    className: "btn_close",
                    onClick: function() {
                        return a(!1)
                    }
                }, b("common.close"))), B && P && (p.a.ENT_NAVER ? r.a.createElement(O.a, {
                    cnameHost: P.cnameHost,
                    cnameValue: P.cnameValue,
                    txtHost: P.txtHost,
                    txtValue: P.txtValue,
                    onClose: function() {
                        return U(!1)
                    },
                    onCheckOwnership: function() {
                        return y(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                            var t, n, r, o, i;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.prev = 0, e.next = 3, s.h.getDomainOwnership(H);
                                    case 3:
                                        if (t = e.sent, n = t.data, r = n.isValid, o = n.type, r) {
                                            e.next = 7;
                                            break
                                        }
                                        return e.abrupt("return", Object(E.c)({
                                            title: b("domain.addalias.alert.record.fail.desc"),
                                            onConfirm: E.c.close
                                        }));
                                    case 7:
                                        if ("MX" === o) {
                                            e.next = 10;
                                            break
                                        }
                                        return e.next = 10, Object(E.c)((function(e, t) {
                                            return {
                                                title: b("domain.addalias.alert.record.success.desc", {
                                                    type: o
                                                }),
                                                onCancel: t,
                                                onConfirm: e
                                            }
                                        }));
                                    case 10:
                                        return e.next = 12, s.h.updateDomainOwnership(H);
                                    case 12:
                                        c(), Object(E.c)({
                                            title: b("domain.addalias.alert.success.desc"),
                                            onConfirm: function() {
                                                U(!1), E.c.close(), x || a(!0)
                                            }
                                        }), e.next = 20;
                                        break;
                                    case 16:
                                        e.prev = 16, e.t0 = e.catch(0), (i = e.t0.message) && Object(E.c)({
                                            title: b("org.alert.error.unknown.tit"),
                                            description: i,
                                            onConfirm: E.c.close
                                        });
                                    case 20:
                                    case "end":
                                        return e.stop()
                                }
                            }), e, null, [
                                [0, 16]
                            ])
                        })))
                    },
                    mxRecordDTO: P.mxRecordDTO,
                    ownershipConfirmed: t !== m.e.NORMAL,
                    fromDomainSetting: !0,
                    domain: P.domain
                }) : r.a.createElement(R, {
                    cnameHost: P.cnameHost,
                    cnameValue: P.cnameValue,
                    txtHost: P.txtHost,
                    txtValue: P.txtValue,
                    onClose: function() {
                        return U(!1)
                    },
                    mxRecordDTO: P.mxRecordDTO,
                    domain: P.domain
                })))
            }
        }
    }
]);
//# sourceMappingURL=13.8d0c57db9ac259b80131.js.map