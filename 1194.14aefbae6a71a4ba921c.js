(window.webpackJsonp = window.webpackJsonp || []).push([
    [1194], {
        1707: function(t, a, e) {
            "use strict";
            e.d(a, "c", (function() {
                return p
            })), e.d(a, "d", (function() {
                return _
            })), e.d(a, "b", (function() {
                return T
            })), e.d(a, "g", (function() {
                return E
            })), e.d(a, "e", (function() {
                return A
            })), e.d(a, "h", (function() {
                return f
            })), e.d(a, "a", (function() {
                return S
            })), e.d(a, "f", (function() {
                return m
            }));
            var r, n, o, c, s = e(10),
                u = e(4),
                i = e(217);

            function d(t) {
                return (d = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                    return typeof t
                } : function(t) {
                    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                })(t)
            }

            function l(t, a, e) {
                return (a = function(t) {
                    var a = function(t, a) {
                        if ("object" != d(t) || !t) return t;
                        var e = t[Symbol.toPrimitive];
                        if (void 0 !== e) {
                            var r = e.call(t, a || "default");
                            if ("object" != d(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === a ? String : Number)(t)
                    }(t, "string");
                    return "symbol" == d(a) ? a : a + ""
                }(a)) in t ? Object.defineProperty(t, a, {
                    value: e,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[a] = e, t
            }
            var p = (l(r = {}, i.a.core.productGroupId, s.a.t("gsaas.product.collabo")), l(r, u.f.COR_FR, s.a.t("gsaas.product.collabo")), l(r, u.f.COR_LT, s.a.t("gsaas.product.collabo")), l(r, u.f.COR_STD, s.a.t("gsaas.product.collabo")), l(r, u.f.COR_STD_P, s.a.t("gsaas.product.collabo")), l(r, u.f.COR_T, s.a.t("gsaas.product.collabo")), l(r, i.a.drive.productGroupId, s.a.t("gsaas.product.drive")), l(r, u.f.DRV_LT, s.a.t("gsaas.product.drive")), l(r, u.f.DRV_STD, s.a.t("gsaas.product.drive")), l(r, u.f.DRV_STD_P, s.a.t("gsaas.product.drive")), l(r, u.f.DRV_T, s.a.t("gsaas.product.drive")), l(r, i.a.clovaNote.productGroupId, s.a.t("product.clovanote")), l(r, u.f.CNT_LT, s.a.t("product.clovanote")), l(r, u.f.CNT_TM, s.a.t("product.clovanote")), l(r, u.f.CNT_BZ, s.a.t("product.clovanote")), l(r, u.f.CNT_BZP, s.a.t("product.clovanote")), l(r, u.f.CNT_ENT, s.a.t("product.clovanote")), l(r, u.f.CNT_T, s.a.t("product.clovanote")), l(r, i.a.approval.productGroupId, s.a.t("gsaas.category.support")), l(r, u.f.APP_STD, s.a.t("gsaas.category.support")), l(r, u.f.APP_T, s.a.t("gsaas.category.support")), l(r, i.a.attendance.productGroupId, s.a.t("gsaas.category.support")), l(r, u.f.ATT_STD, s.a.t("gsaas.category.support")), l(r, u.f.ATT_T, s.a.t("gsaas.category.support")), l(r, i.a.payroll.productGroupId, s.a.t("gsaas.category.support")), l(r, u.f.PAY_STD, s.a.t("gsaas.category.support")), l(r, u.f.PAY_T, s.a.t("gsaas.category.support")), l(r, i.a.finance.productGroupId, s.a.t("gsaas.category.support")), l(r, u.f.FIN_STD, s.a.t("gsaas.category.support")), l(r, u.f.FIN_T, s.a.t("gsaas.category.support")), l(r, i.a.storage.productGroupId, s.a.t("gsaas.product.sstg")), l(r, u.f.STG_1T, s.a.t("gsaas.product.sstg")), l(r, u.f.STG_5T, s.a.t("gsaas.product.sstg")), l(r, u.f.STG_10T, s.a.t("gsaas.product.sstg")), l(r, u.f.STG_25T, s.a.t("gsaas.product.sstg")), l(r, u.f.STG_50T, s.a.t("gsaas.product.sstg")), l(r, u.f.STG_100T, s.a.t("gsaas.product.sstg")), l(r, u.f.STG_500T, s.a.t("gsaas.product.sstg")), l(r, i.a.lineWorks.productGroupId, s.a.t("gsaas.product.lw")), l(r, u.f.WORKS_FREE, s.a.t("gsaas.product.lw")), l(r, u.f.WORKS_STANDARD, s.a.t("gsaas.product.lw")), l(r, u.f.WORKS_STANDARD_TRIAL, s.a.t("gsaas.product.lw")), l(r, u.f.WORKS_ADVANCED, s.a.t("gsaas.product.lw")), l(r, u.f.WORKS_ADVANCED_TRIAL, s.a.t("gsaas.product.lw")), l(r, i.a.roger.productGroupId, s.a.t("gsaas.product.roger")), l(r, u.f.ROGER_FREE, s.a.t("gsaas.product.roger")), l(r, u.f.ROGER_STANDARD, s.a.t("gsaas.product.roger")), l(r, u.f.ROGER_STANDARD_TRIAL, s.a.t("gsaas.product.roger")), l(r, u.f.ROGER_ADVANCED, s.a.t("gsaas.product.roger")), l(r, u.f.ROGER_ADVANCED_TRIAL, s.a.t("gsaas.product.roger")), l(r, i.a.aiNote.productGroupId, s.a.t("gsaas.product.ainote")), l(r, u.f.AINOTE_FREE, s.a.t("gsaas.product.ainote")), l(r, u.f.AINOTE_SOLO, s.a.t("gsaas.product.ainote")), l(r, u.f.AINOTE_SOLO_TRIAL, s.a.t("gsaas.product.ainote")), l(r, u.f.AINOTE_TEAM, s.a.t("gsaas.product.ainote")), l(r, u.f.AINOTE_TEAM_TRIAL, s.a.t("gsaas.product.ainote")), l(r, u.f.AINOTE_BUSINESS, s.a.t("gsaas.product.ainote")), l(r, u.f.AINOTE_BUSINESS_TRIAL, s.a.t("gsaas.product.ainote")), l(r, u.f.AINOTE_ENTERPRISE, s.a.t("gsaas.product.ainote")), l(r, u.f.AINOTE_ENTERPRISE_TRIAL, s.a.t("gsaas.product.ainote")), r),
                _ = (l(n = {}, i.a.core.productGroupId, s.a.t("gsaas.product.collabo")), l(n, u.f.COR_FR, s.a.t("gsaas.product.collabo")), l(n, u.f.COR_LT, s.a.t("gsaas.product.collabo")), l(n, u.f.COR_STD, s.a.t("gsaas.product.collabo")), l(n, u.f.COR_STD_P, s.a.t("gsaas.product.collabo")), l(n, u.f.COR_T, s.a.t("gsaas.product.collabo")), l(n, i.a.drive.productGroupId, s.a.t("gsaas.product.drive")), l(n, u.f.DRV_LT, s.a.t("gsaas.product.drive")), l(n, u.f.DRV_STD, s.a.t("gsaas.product.drive")), l(n, u.f.DRV_STD_P, s.a.t("gsaas.product.drive")), l(n, u.f.DRV_T, s.a.t("gsaas.product.drive")), l(n, i.a.clovaNote.productGroupId, s.a.t("product.clovanote")), l(n, u.f.CNT_LT, s.a.t("product.clovanote")), l(n, u.f.CNT_TM, s.a.t("product.clovanote")), l(n, u.f.CNT_BZ, s.a.t("product.clovanote")), l(n, u.f.CNT_BZP, s.a.t("product.clovanote")), l(n, u.f.CNT_ENT, s.a.t("product.clovanote")), l(n, u.f.CNT_T, s.a.t("product.clovanote")), l(n, i.a.approval.productGroupId, s.a.t("gsaas.product.approval")), l(n, u.f.APP_STD, s.a.t("gsaas.product.approval")), l(n, u.f.APP_T, s.a.t("gsaas.product.approval")), l(n, i.a.attendance.productGroupId, s.a.t("gsaas.product.attendance")), l(n, u.f.ATT_STD, s.a.t("gsaas.product.attendance")), l(n, u.f.ATT_T, s.a.t("gsaas.product.attendance")), l(n, i.a.payroll.productGroupId, s.a.t("gsaas.product.payroll")), l(n, u.f.PAY_STD, s.a.t("gsaas.product.payroll")), l(n, u.f.PAY_T, s.a.t("gsaas.product.payroll")), l(n, i.a.finance.productGroupId, s.a.t("gsaas.product.finance")), l(n, u.f.FIN_STD, s.a.t("gsaas.product.finance")), l(n, u.f.FIN_T, s.a.t("gsaas.product.finance")), l(n, i.a.storage.productGroupId, s.a.t("gsaas.product.sstg")), l(n, u.f.STG_1T, s.a.t("gsaas.product.sstg")), l(n, u.f.STG_5T, s.a.t("gsaas.product.sstg")), l(n, u.f.STG_10T, s.a.t("gsaas.product.sstg")), l(n, u.f.STG_25T, s.a.t("gsaas.product.sstg")), l(n, u.f.STG_50T, s.a.t("gsaas.product.sstg")), l(n, u.f.STG_100T, s.a.t("gsaas.product.sstg")), l(n, u.f.STG_500T, s.a.t("gsaas.product.sstg")), l(n, i.a.lineWorks.productGroupId, s.a.t("gsaas.product.lw")), l(n, u.f.WORKS_FREE, s.a.t("gsaas.product.lw")), l(n, u.f.WORKS_STANDARD, s.a.t("gsaas.product.lw")), l(n, u.f.WORKS_STANDARD_TRIAL, s.a.t("gsaas.product.lw")), l(n, u.f.WORKS_ADVANCED, s.a.t("gsaas.product.lw")), l(n, u.f.WORKS_ADVANCED_TRIAL, s.a.t("gsaas.product.lw")), l(n, i.a.roger.productGroupId, s.a.t("gsaas.product.roger")), l(n, u.f.ROGER_FREE, s.a.t("gsaas.product.roger")), l(n, u.f.ROGER_STANDARD, s.a.t("gsaas.product.roger")), l(n, u.f.ROGER_STANDARD_TRIAL, s.a.t("gsaas.product.roger")), l(n, u.f.ROGER_ADVANCED, s.a.t("gsaas.product.roger")), l(n, u.f.ROGER_ADVANCED_TRIAL, s.a.t("gsaas.product.roger")), l(n, i.a.aiNote.productGroupId, s.a.t("gsaas.product.ainote")), l(n, u.f.AINOTE_FREE, s.a.t("gsaas.product.ainote")), l(n, u.f.AINOTE_SOLO, s.a.t("gsaas.product.ainote")), l(n, u.f.AINOTE_SOLO_TRIAL, s.a.t("gsaas.product.ainote")), l(n, u.f.AINOTE_TEAM, s.a.t("gsaas.product.ainote")), l(n, u.f.AINOTE_TEAM_TRIAL, s.a.t("gsaas.product.ainote")), l(n, u.f.AINOTE_BUSINESS, s.a.t("gsaas.product.ainote")), l(n, u.f.AINOTE_BUSINESS_TRIAL, s.a.t("gsaas.product.ainote")), l(n, u.f.AINOTE_ENTERPRISE, s.a.t("gsaas.product.ainote")), l(n, u.f.AINOTE_ENTERPRISE_TRIAL, s.a.t("gsaas.product.ainote")), n),
                T = (l(o = {}, u.f.COR_FR, s.a.t("gsaas.plan.free")), l(o, u.f.COR_LT, s.a.t("gsaas.plan.lite")), l(o, u.f.COR_STD, s.a.t("gsaas.plan.standard")), l(o, u.f.COR_STD_P, s.a.t("gsaas.plan.standardPlus")), l(o, u.f.COR_T, s.a.t("pay.usagestatus.dashboard.attr.trial_kr")), l(o, u.f.DRV_LT, s.a.t("gsaas.plan.lite")), l(o, u.f.DRV_STD, s.a.t("gsaas.plan.standard")), l(o, u.f.DRV_STD_P, s.a.t("gsaas.plan.standardPlus")), l(o, u.f.DRV_T, s.a.t("pay.usagestatus.dashboard.attr.trial_kr")), l(o, u.f.CNT_LT, s.a.t("gsaas.plan.lite")), l(o, u.f.CNT_TM, s.a.t("gsaas.plan.team")), l(o, u.f.CNT_BZ, s.a.t("gsaas.plan.business")), l(o, u.f.CNT_BZP, s.a.t("clovanote.product.plan.bizplus")), l(o, u.f.CNT_ENT, s.a.t("gsaas.plan.enterprise")), l(o, u.f.CNT_T, s.a.t("pay.usagestatus.dashboard.attr.trial_kr")), l(o, u.f.APP_STD, s.a.t("gsaas.product.approval")), l(o, u.f.APP_T, s.a.t("pay.usagestatus.dashboard.attr.trial_kr")), l(o, u.f.ATT_STD, s.a.t("gsaas.product.attendance")), l(o, u.f.ATT_T, s.a.t("pay.usagestatus.dashboard.attr.trial_kr")), l(o, u.f.PAY_STD, s.a.t("gsaas.product.payroll")), l(o, u.f.PAY_T, s.a.t("pay.usagestatus.dashboard.attr.trial_kr")), l(o, u.f.FIN_STD, s.a.t("gsaas.product.finance")), l(o, u.f.FIN_T, s.a.t("pay.usagestatus.dashboard.attr.trial_kr")), l(o, u.f.STG_1T, "1TB"), l(o, u.f.STG_5T, "5TB"), l(o, u.f.STG_10T, "10TB"), l(o, u.f.STG_25T, "25TB"), l(o, u.f.STG_50T, "50TB"), l(o, u.f.STG_100T, "100TB"), l(o, u.f.STG_500T, "500TB"), l(o, u.f.WORKS_FREE, s.a.t("pay.word.item.free.extension")), l(o, u.f.WORKS_STANDARD, s.a.t("pay.word.item.standard.extension")), l(o, u.f.WORKS_STANDARD_TRIAL, s.a.t("pay.word.item.standard.extension")), l(o, u.f.WORKS_ADVANCED, s.a.t("pay.word.item.advanced.extension")), l(o, u.f.WORKS_ADVANCED_TRIAL, s.a.t("pay.word.item.advanced.extension")), l(o, u.f.ROGER_FREE, s.a.t("pay.word.item.free.extension")), l(o, u.f.ROGER_STANDARD, s.a.t("pay.word.item.standard.extension")), l(o, u.f.ROGER_STANDARD_TRIAL, s.a.t("pay.word.item.standard.extension")), l(o, u.f.ROGER_ADVANCED, s.a.t("pay.word.item.advanced.extension")), l(o, u.f.ROGER_ADVANCED_TRIAL, s.a.t("pay.word.item.advanced.extension")), l(o, u.f.AINOTE_FREE, s.a.t("ainote.free.plan.name")), l(o, u.f.AINOTE_SOLO, s.a.t("ainote.solo.plan.name")), l(o, u.f.AINOTE_SOLO_TRIAL, s.a.t("ainote.solo.plan.name")), l(o, u.f.AINOTE_TEAM, s.a.t("ainote.team.plan.name")), l(o, u.f.AINOTE_TEAM_TRIAL, s.a.t("ainote.team.plan.name")), l(o, u.f.AINOTE_BUSINESS, s.a.t("ainote.business.plan.name")), l(o, u.f.AINOTE_BUSINESS_TRIAL, s.a.t("ainote.business.plan.name")), l(o, u.f.AINOTE_ENTERPRISE, s.a.t("ainote.enterprise.plan.name")), l(o, u.f.AINOTE_ENTERPRISE_TRIAL, s.a.t("ainote.enterprise.plan.name")), o),
                E = function(t) {
                    switch (t) {
                        case u.g.BUSINESS_CONTACT_250K:
                            return 25;
                        case u.g.BUSINESS_CONTACT_500K:
                            return 50;
                        case u.g.BUSINESS_CONTACT_1500K:
                            return 150;
                        case u.g.BUSINESS_CONTACT_5000K:
                            return 500;
                        case u.g.SHARED_STORAGE_1TB:
                            return 1;
                        case u.g.SHARED_STORAGE_5TB:
                            return 5;
                        case u.g.SHARED_STORAGE_10TB:
                            return 10;
                        case u.g.SHARED_STORAGE_25TB:
                            return 25;
                        case u.g.SHARED_STORAGE_50TB:
                            return 50;
                        case u.g.SHARED_STORAGE_100TB:
                            return 100;
                        case u.g.SHARED_STORAGE_500TB:
                            return 500;
                        default:
                            return 0
                    }
                },
                A = function(t) {
                    var a;
                    switch (t) {
                        case u.g.BUSINESS_CONTACT_250K:
                        case u.g.BUSINESS_CONTACT_500K:
                        case u.g.BUSINESS_CONTACT_1500K:
                        case u.g.BUSINESS_CONTACT_5000K:
                            a = E(t);
                            break;
                        default:
                            return ""
                    }
                    return s.a.t("usagestatus.product.renewal.layer.done.info.contact", {
                        maxnum: a
                    })
                },
                f = function(t) {
                    var a;
                    switch (t) {
                        case u.g.SHARED_STORAGE_1TB:
                        case u.g.SHARED_STORAGE_5TB:
                        case u.g.SHARED_STORAGE_10TB:
                        case u.g.SHARED_STORAGE_25TB:
                        case u.g.SHARED_STORAGE_50TB:
                        case u.g.SHARED_STORAGE_100TB:
                        case u.g.SHARED_STORAGE_500TB:
                            a = E(t);
                            break;
                        default:
                            return ""
                    }
                    return s.a.t("pay.usagestatus.option.sharedstorage.desc_2", {
                        N: a
                    })
                },
                S = (l(c = {}, u.g.ACV400, s.a.t("gsaas.option.arcMessage")), l(c, u.g.ACV401, s.a.t("gsaas.option.arcMessage")), l(c, u.g.ACV500, s.a.t("gsaas.option.arcMail")), l(c, u.g.ACV501, s.a.t("gsaas.option.arcMail")), l(c, u.g.OCE101, s.a.t("gsaas.option.coedit")), l(c, u.g.OCE201, s.a.t("gsaas.option.coedit")), l(c, u.g.TXI01, s.a.t("gsaas.option.taxInvoice")), l(c, u.g.PLG00, s.a.t("gsaas.option.pledge")), l(c, u.g.PLG01, s.a.t("gsaas.option.pledge")), l(c, u.g.RSV00, s.a.t("gsaas.option.reservation")), l(c, u.g.RSV01, s.a.t("gsaas.option.reservation")), l(c, u.g.COC00, s.a.t("gsaas.option.corpCard")), l(c, u.g.COC01, s.a.t("gsaas.option.corpCard")), l(c, u.g.RECORDING_TRANS_SUMMARY_ONCE_CHARGE, s.a.t("clovanote.option.onetime")), l(c, u.g.RECORDING_TRANS_SUMMARY_MONTHLY_CHARGE, s.a.t("clovanote.option.monthly")), l(c, u.g.MESSAGE_ARCHIVING, s.a.t("pay.option.message-archive.lbl")), l(c, u.g.MAIL_ARCHIVING, s.a.t("pay.option.mail-archive.lbl")), l(c, u.g.DRIVE, s.a.t("pay.option.drive.lbl")), l(c, u.g.DRIVE_PLUS_STANDARD, s.a.t("gsaas.option.drivePlus")), l(c, u.g.DRIVE_PLUS_ADVANCED, s.a.t("gsaas.option.drivePlus")), l(c, u.g.CSTALK_S, s.a.t("cxtalk.product.name.s")), l(c, u.g.CSTALK_M, s.a.t("cxtalk.product.name.m")), l(c, u.g.CSTALK_L, s.a.t("cxtalk.product.name.l")), l(c, u.g.SHARED_STORAGE_1TB, s.a.t("pay.option.shared-storage.lbl")), l(c, u.g.SHARED_STORAGE_5TB, s.a.t("pay.option.shared-storage.lbl")), l(c, u.g.SHARED_STORAGE_10TB, s.a.t("pay.option.shared-storage.lbl")), l(c, u.g.SHARED_STORAGE_25TB, s.a.t("pay.option.shared-storage.lbl")), l(c, u.g.SHARED_STORAGE_50TB, s.a.t("pay.option.shared-storage.lbl")), l(c, u.g.SHARED_STORAGE_100TB, s.a.t("pay.option.shared-storage.lbl")), l(c, u.g.SHARED_STORAGE_500TB, s.a.t("pay.option.shared-storage.lbl")), l(c, u.g.BUSINESS_CONTACT_250K, s.a.t("pay.option.contact.lbl")), l(c, u.g.BUSINESS_CONTACT_500K, s.a.t("pay.option.contact.lbl")), l(c, u.g.BUSINESS_CONTACT_1500K, s.a.t("pay.option.contact.lbl")), l(c, u.g.BUSINESS_CONTACT_5000K, s.a.t("pay.option.contact.lbl")), l(c, u.g.TRANSITION_TIME_ADD_TYPE1_ONCE, s.a.t("ainote.option.onetime")), l(c, u.g.TRANSITION_TIME_ADD_TYPE1_MONTHLY, s.a.t("ainote.option.monthly")), l(c, u.g.TRANSITION_TIME_ADD_TYPE2_ONCE, s.a.t("ainote.option.montly.6000")), l(c, u.g.TRANSITION_TIME_ADD_TYPE2_MONTHLY, s.a.t("ainote.option.once.6000")), c),
                m = function(t) {
                    switch (t) {
                        case u.g.SHARED_STORAGE_1TB:
                        case u.g.SHARED_STORAGE_5TB:
                        case u.g.SHARED_STORAGE_10TB:
                        case u.g.SHARED_STORAGE_25TB:
                        case u.g.SHARED_STORAGE_50TB:
                        case u.g.SHARED_STORAGE_100TB:
                        case u.g.SHARED_STORAGE_500TB:
                            return f(t);
                        case u.g.BUSINESS_CONTACT_250K:
                        case u.g.BUSINESS_CONTACT_500K:
                        case u.g.BUSINESS_CONTACT_1500K:
                        case u.g.BUSINESS_CONTACT_5000K:
                            return A(t);
                        default:
                            return ""
                    }
                }
        },
        1717: function(t, a, e) {
            "use strict";
            e.d(a, "b", (function() {
                return u
            })), e.d(a, "a", (function() {
                return i
            }));
            var r = e(0),
                n = e(45),
                o = e(28),
                c = e(1723),
                s = e(1738);

            function u() {
                var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                    a = Object(r.useContext)(s.a),
                    e = (null == t ? void 0 : t.isPublic) ? "public" : (null == a ? void 0 : a.menuCode) || "public",
                    c = d(t) ? t.href : void 0;
                return function() {
                    var a = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                    return i(Object.assign(Object.assign(Object.assign({}, t), a), {
                        isMobile: o.a && n.isMobile,
                        url: c || "/api/".concat(e).concat(null == a ? void 0 : a.url)
                    }))
                }
            }

            function i(t) {
                var a = t.url;
                t.isMobile && !a.includes("#w_download") && (a += "#w_download");
                var e = t.method || "get",
                    r = function(t) {
                        return "post" === t.method || "POST" === t.method
                    }(t) ? t.data : t.params,
                    n = document.getElementById("downloadModuleIframe"),
                    o = document.getElementById("downloadModuleForm");
                n || (n = document.createElement("iframe")).setAttribute("id", "downloadModuleIframe"), o ? o.innerHTML = "" : (o = document.createElement("form")).setAttribute("id", "downloadModuleForm"), t.isMobile || (n.setAttribute("style", "display:none;"), n.setAttribute("name", "download_frame"), document.body.appendChild(n)), o.setAttribute("style", "display:none;"), t.isMobile || o.setAttribute("target", "download_frame"), o.setAttribute("action", a), o.setAttribute("method", e), t.contentType && o.setAttribute("enctype", t.contentType), o = Object(c.a)(o, r || {}), document.body.appendChild(o), o.submit()
            }

            function d(t) {
                return "string" == typeof t.href
            }
        },
        1718: function(t, a, e) {
            "use strict";
            e.d(a, "b", (function() {
                return r
            })), e.d(a, "a", (function() {
                return n
            }));
            var r = function(t) {
                    if (!t) return !1;
                    try {
                        var a = new URL(t);
                        return ["http:", "https:"].includes(a.protocol)
                    } catch (t) {
                        return !1
                    }
                },
                n = function(t) {
                    if (!t) return !1;
                    try {
                        var a = new URL(t);
                        return Boolean(a)
                    } catch (t) {
                        return !1
                    }
                }
        },
        1723: function(t, a, e) {
            "use strict";
            e.d(a, "b", (function() {
                return n
            })), e.d(a, "a", (function() {
                return c
            }));
            var r = e(1718);

            function n(t) {
                var a = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
                        iframe: null,
                        form: "formdataForm"
                    },
                    e = a.iframe,
                    n = a.form,
                    o = t.url,
                    s = t.method,
                    u = void 0 === s ? "get" : s,
                    i = t.target,
                    d = void 0 === i ? e : i,
                    l = t.contentType,
                    p = "GET" === u.toUpperCase() ? t.params : t.data;
                if (!Object(r.b)(o)) throw new Error("Invalid URL: ".concat(o));
                if (e) {
                    var _ = document.getElementById(e);
                    _ || ((_ = document.createElement("iframe")).setAttribute("id", e), document.body.appendChild(_)), _.setAttribute("style", "display:none;"), _.setAttribute("name", "".concat(d))
                }
                var T = document.getElementById(n);
                T ? T.innerHTML = "" : ((T = document.createElement("form")).setAttribute("id", n), document.body.appendChild(T)), T.setAttribute("style", "display:none;"), T.setAttribute("action", o), T.setAttribute("method", u), T.setAttribute("target", null != d ? d : "_self"), l && T.setAttribute("enctype", l), (T = c(T, p || {})).submit()
            }

            function o(t, a) {
                var e = document.createElement("input");
                return e.setAttribute("name", t), e.setAttribute("value", a), e
            }

            function c(t, a) {
                return Object.keys(a).forEach((function(e) {
                    var r = a[e];
                    if (Array.isArray(r)) r.forEach((function(a) {
                        t.appendChild(o(e, a))
                    }));
                    else {
                        var n = o(e, r);
                        t.appendChild(n)
                    }
                })), t
            }
        },
        1736: function(t, a, e) {
            "use strict";
            e.d(a, "a", (function() {
                return u
            })), e.d(a, "d", (function() {
                return i
            })), e.d(a, "b", (function() {
                return d
            })), e.d(a, "c", (function() {
                return l
            }));
            var r, n = e(4),
                o = e(217);

            function c(t) {
                return (c = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                    return typeof t
                } : function(t) {
                    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                })(t)
            }

            function s(t, a, e) {
                return (a = function(t) {
                    var a = function(t, a) {
                        if ("object" != c(t) || !t) return t;
                        var e = t[Symbol.toPrimitive];
                        if (void 0 !== e) {
                            var r = e.call(t, a || "default");
                            if ("object" != c(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === a ? String : Number)(t)
                    }(t, "string");
                    return "symbol" == c(a) ? a : a + ""
                }(a)) in t ? Object.defineProperty(t, a, {
                    value: e,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[a] = e, t
            }
            var u = (s(r = {}, n.f.COR_FR, ["purchase.products.collabo.fr.desc1", "purchase.products.collabo.fr.desc2", "purchase.products.collabo.fr.desc3"]), s(r, n.f.COR_LT, ["purchase.products.collabo.bs.desc1", "purchase.products.collabo.bs.desc2", "purchase.products.collabo.bs.desc3"]), s(r, n.f.COR_STD, ["purchase.products.collabo.std.desc1", "purchase.products.collabo.std.desc2", "purchase.products.collabo.std.desc3", "purchase.products.collabo.std.desc4", "purchase.products.collabo.std.driveInclude"]), s(r, n.f.COR_STD_P, ["purchase.products.collabo.stdPlus.desc1", "purchase.products.collabo.stdPlus.desc2", "purchase.products.collabo.stdPlus.desc3", "purchase.products.collabo.stdPlus.desc4", "purchase.products.collabo.stdPlus.desc5", "purchase.products.collabo.stdPlus.desc6", "purchase.products.collabo.stdPlus.driveInclude"]), s(r, n.f.COR_T, []), s(r, n.f.DRV_LT, ["purchase.products.drive.lt.desc1", "purchase.products.drive.lt.desc2", "purchase.products.drive.lt.desc3"]), s(r, n.f.DRV_STD, ["purchase.products.drive.bs.desc1", "purchase.products.drive.bs.desc2", "purchase.products.drive.bs.desc3.preparing"]), s(r, n.f.DRV_STD_P, ["purchase.products.drive.std.desc1", "purchase.products.drive.std.desc2", "purchase.products.drive.std.desc3.preparing", "purchase.products.drive.std.desc4.preparing", "purchase.products.drive.std.desc5.preparing"]), s(r, n.f.DRV_T, []), s(r, n.f.CNT_LT, ["purchase.products.note.lt.desc1", "purchase.products.note.lt.desc2", "purchase.products.note.team.desc3", "purchase.products.note.team.desc4"]), s(r, n.f.CNT_TM, ["purchase.products.note.team.desc1_new", "purchase.products.note.team.desc2_new", "purchase.products.note.team.desc3", "purchase.products.note.team.desc4"]), s(r, n.f.CNT_BZ, ["purchase.products.note.bs.desc1", "purchase.products.note.bs.desc2", "purchase.products.note.team.desc3", "purchase.products.note.team.desc4"]), s(r, n.f.CNT_BZP, ["purchase.products.note.ent.desc1", "purchase.products.note.ent.desc2", "purchase.products.note.team.desc3", "purchase.products.note.team.desc4"]), s(r, n.f.CNT_ENT, []), s(r, n.f.CNT_T, []), s(r, n.f.APP_STD, ["purchase.product.card.approval.desc1", "purchase.product.card.approval.desc2", "purchase.product.card.approval.desc3"]), s(r, n.f.APP_T, []), s(r, n.f.ATT_STD, ["purchase.product.card.attendance.desc1", "purchase.product.card.attendance.desc2"]), s(r, n.f.ATT_T, []), s(r, n.f.PAY_STD, ["purchase.product.card.payroll.desc1", "purchase.product.card.payroll.desc2"]), s(r, n.f.PAY_T, []), s(r, n.f.FIN_STD, ["purchase.product.card.finance.desc1", "purchase.product.card.finance.desc2"]), s(r, n.f.FIN_T, []), s(r, n.f.STG_1T, []), s(r, n.f.STG_5T, []), s(r, n.f.STG_10T, []), s(r, n.f.STG_25T, []), s(r, n.f.STG_50T, []), s(r, n.f.STG_100T, []), s(r, n.f.STG_500T, []), r),
                i = function(t) {
                    return [o.a.approval.productGroupId, o.a.attendance.productGroupId, o.a.payroll.productGroupId, o.a.finance.productGroupId].includes(t)
                },
                d = function(t) {
                    return [n.d.RECORDING_TRANS_SUMMARY_ONCE_CHARGE, n.g.RECORDING_TRANS_SUMMARY_ONCE_CHARGE, n.d.RECORDING_TRANS_SUMMARY_MONTHLY_CHARGE, n.g.RECORDING_TRANS_SUMMARY_MONTHLY_CHARGE, n.d.TRANSITION_TIME_ADD_TYPE1_ONCE, n.g.TRANSITION_TIME_ADD_TYPE1_ONCE, n.d.TRANSITION_TIME_ADD_TYPE1_MONTHLY, n.g.TRANSITION_TIME_ADD_TYPE1_MONTHLY, n.d.TRANSITION_TIME_ADD_TYPE2_ONCE, n.g.TRANSITION_TIME_ADD_TYPE2_ONCE, n.d.TRANSITION_TIME_ADD_TYPE2_MONTHLY, n.g.TRANSITION_TIME_ADD_TYPE2_MONTHLY].includes(t)
                },
                l = function(t) {
                    return [n.d.RECORDING_TRANS_SUMMARY_ONCE_CHARGE, n.g.RECORDING_TRANS_SUMMARY_ONCE_CHARGE, n.d.TRANSITION_TIME_ADD_TYPE1_ONCE, n.g.TRANSITION_TIME_ADD_TYPE1_ONCE, n.d.TRANSITION_TIME_ADD_TYPE2_ONCE, n.g.TRANSITION_TIME_ADD_TYPE2_ONCE].includes(t)
                }
        },
        1766: function(t, a, e) {
            "use strict";
            e.d(a, "b", (function() {
                return i
            })), e.d(a, "a", (function() {
                return d
            }));
            var r, n = e(29),
                o = e(6),
                c = e(145),
                s = e(1704),
                u = o.a.REGION;

            function i(t) {
                return r[t] || ""
            }

            function d(t) {
                if (!t) return "-";
                var a = "kr" === u ? "main.plan.monthlybill.kr" : "main.plan.monthlybill.jp";
                return Object(c.b)(a, {
                    n: Object(s.a)(t),
                    context: n.a.ENT_LINE_TAIWAN ? "TWD" : void 0
                })
            }! function(t) {
                t[t.January = 1] = "January", t[t.February = 2] = "February", t[t.March = 3] = "March", t[t.April = 4] = "April", t[t.May = 5] = "May", t[t.June = 6] = "June", t[t.July = 7] = "July", t[t.August = 8] = "August", t[t.September = 9] = "September", t[t.October = 10] = "October", t[t.November = 11] = "November", t[t.December = 12] = "December"
            }(r || (r = {}))
        },
        1962: function(t, a, e) {
            "use strict";

            function r(t) {
                return (r = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                    return typeof t
                } : function(t) {
                    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                })(t)
            }

            function n(t, a) {
                if (!(t instanceof a)) throw new TypeError("Cannot call a class as a function")
            }

            function o(t, a) {
                for (var e = 0; e < a.length; e++) {
                    var r = a[e];
                    r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(t, c(r.key), r)
                }
            }

            function c(t) {
                var a = function(t, a) {
                    if ("object" != r(t) || !t) return t;
                    var e = t[Symbol.toPrimitive];
                    if (void 0 !== e) {
                        var n = e.call(t, a || "default");
                        if ("object" != r(n)) return n;
                        throw new TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === a ? String : Number)(t)
                }(t, "string");
                return "symbol" == r(a) ? a : a + ""
            }

            function s(t, a) {
                return (s = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(t, a) {
                    return t.__proto__ = a, t
                })(t, a)
            }

            function u(t) {
                var a = function() {
                    try {
                        var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
                    } catch (t) {}
                    return function() {
                        return !!t
                    }()
                }();
                return function() {
                    var e, r = d(t);
                    if (a) {
                        var n = d(this).constructor;
                        e = Reflect.construct(r, arguments, n)
                    } else e = r.apply(this, arguments);
                    return i(this, e)
                }
            }

            function i(t, a) {
                if (a && ("object" == r(a) || "function" == typeof a)) return a;
                if (void 0 !== a) throw new TypeError("Derived constructors may only return object or undefined");
                return function(t) {
                    if (void 0 === t) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
                    return t
                }(t)
            }

            function d(t) {
                return (d = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(t) {
                    return t.__proto__ || Object.getPrototypeOf(t)
                })(t)
            }
            var l = function(t) {
                ! function(t, a) {
                    if ("function" != typeof a && null !== a) throw new TypeError("Super expression must either be null or a function");
                    t.prototype = Object.create(a && a.prototype, {
                        constructor: {
                            value: t,
                            writable: !0,
                            configurable: !0
                        }
                    }), Object.defineProperty(t, "prototype", {
                        writable: !1
                    }), a && s(t, a)
                }(i, t);
                var a, e, r, c = u(i);

                function i() {
                    return n(this, i), c.apply(this, arguments)
                }
                return a = i, (e = [{
                    key: "getAppProducts",
                    value: function(t) {
                        return this.get("/p/pay/v2/eco-app-details/".concat(t)).then((function(t) {
                            return t.data
                        }))
                    }
                }, {
                    key: "getUsingApps",
                    value: function(t) {
                        return this.get("/p/pay/v2/eco-apps/".concat(t)).then((function(t) {
                            return t.data
                        }))
                    }
                }, {
                    key: "getUsingAppList",
                    value: function(t) {
                        return this.get("/p/pay/v2/eco-apps", {
                            params: t ? {
                                withdrawalType: t
                            } : {}
                        })
                    }
                }, {
                    key: "suspendEcoApps",
                    value: function() {
                        return this.post("/p/pay/v2/eco-apps/suspension")
                    }
                }]) && o(a.prototype, e), r && o(a, r), Object.defineProperty(a, "prototype", {
                    writable: !1
                }), i
            }(e(42).a);
            l.servicePath = "/pay";
            var p = new l;
            a.a = p
        },
        2054: function(t, a, e) {
            "use strict";
            e.d(a, "a", (function() {
                return i
            }));
            var r = e(10),
                n = e(217),
                o = e(1);

            function c(t) {
                return (c = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                    return typeof t
                } : function(t) {
                    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                })(t)
            }

            function s(t, a) {
                for (var e = 0; e < a.length; e++) {
                    var r = a[e];
                    r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(t, u(r.key), r)
                }
            }

            function u(t) {
                var a = function(t, a) {
                    if ("object" != c(t) || !t) return t;
                    var e = t[Symbol.toPrimitive];
                    if (void 0 !== e) {
                        var r = e.call(t, a || "default");
                        if ("object" != c(r)) return r;
                        throw new TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === a ? String : Number)(t)
                }(t, "string");
                return "symbol" == c(a) ? a : a + ""
            }
            var i = function() {
                function t(a, e) {
                    ! function(t, a) {
                        if (!(t instanceof a)) throw new TypeError("Cannot call a class as a function")
                    }(this, t), this.optionProductId = a, this.subOptionId = e, this.productGroup = function(t) {
                        switch (t) {
                            case o.a.ACV5:
                            case o.a.ACV4:
                            case o.a.OCE1:
                                return n.a.core;
                            case o.a.COC:
                                return n.a.finance;
                            case o.a.OCE2:
                                return n.a.drive;
                            case o.a.RECORDING_TRANS_SUMMARY_ONCE_CHARGE:
                            case o.a.RECORDING_TRANS_SUMMARY_MONTHLY_CHARGE:
                                return n.a.clovaNote;
                            case o.a.TXI:
                            case o.a.PLG:
                            case o.a.RSV:
                                return n.a.approval;
                            case o.a.MESSAGE_ARCHIVING:
                            case o.a.MAIL_ARCHIVING:
                            case o.a.DRIVE:
                            case o.a.CSTALK_S:
                            case o.a.CSTALK_M:
                            case o.a.CSTALK_L:
                            case o.a.SHARED_STORAGE:
                            case o.a.BUSINESS_CONTACT:
                                return n.a.lineWorks;
                            case o.a.TRANSITION_TIME_ADD_TYPE1_ONCE:
                            case o.a.TRANSITION_TIME_ADD_TYPE1_MONTHLY:
                            case o.a.TRANSITION_TIME_ADD_TYPE2_ONCE:
                            case o.a.TRANSITION_TIME_ADD_TYPE2_MONTHLY:
                                return n.a.aiNote;
                            default:
                                return null
                        }
                    }(a), this.availableProductIds = function(t) {
                        switch (t) {
                            case o.d.ACV500:
                                return [o.c.COR_T];
                            case o.d.ACV501:
                                return [o.c.COR_STD, o.c.COR_STD_P];
                            case o.d.ACV400:
                                return [o.c.COR_T];
                            case o.d.ACV401:
                                return [o.c.COR_LT, o.c.COR_STD, o.c.COR_STD_P];
                            case o.d.COC00:
                                return [o.c.FIN_T];
                            case o.d.COC01:
                                return [o.c.FIN_STD];
                            case o.d.OCE101:
                                return [o.c.COR_STD];
                            case o.d.OCE201:
                                return [o.c.DRV_LT];
                            case o.d.TXI01:
                                return [o.c.APP_STD];
                            case o.d.PLG00:
                                return [o.c.APP_T];
                            case o.d.PLG01:
                                return [o.c.APP_STD];
                            case o.d.RSV00:
                                return [o.c.APP_T];
                            case o.d.RSV01:
                                return [o.c.APP_STD];
                            case o.d.RECORDING_TRANS_SUMMARY_ONCE_CHARGE:
                            case o.d.RECORDING_TRANS_SUMMARY_MONTHLY_CHARGE:
                                return [o.c.CNT_LT, o.c.CNT_TM, o.c.CNT_BZ, o.c.CNT_BZP, o.c.CNT_ENT];
                            case o.d.MESSAGE_ARCHIVING:
                                return [o.c.WORKS_STANDARD, o.c.WORKS_STANDARD_TRIAL, o.c.WORKS_ADVANCED, o.c.WORKS_ADVANCED_TRIAL];
                            case o.d.MAIL_ARCHIVING:
                                return [o.c.WORKS_ADVANCED, o.c.WORKS_ADVANCED_TRIAL];
                            case o.d.DRIVE:
                                return [o.c.WORKS_STANDARD, o.c.WORKS_STANDARD_TRIAL, o.c.WORKS_ADVANCED, o.c.WORKS_ADVANCED_TRIAL];
                            case o.d.DRIVE_PLUS_STANDARD:
                                return [o.c.WORKS_STANDARD, o.c.WORKS_STANDARD_TRIAL];
                            case o.d.DRIVE_PLUS_ADVANCED:
                                return [o.c.WORKS_ADVANCED, o.c.WORKS_ADVANCED_TRIAL];
                            case o.d.CSTALK_S:
                                return [o.c.WORKS_STANDARD, o.c.WORKS_STANDARD_TRIAL, o.c.WORKS_ADVANCED, o.c.WORKS_ADVANCED_TRIAL];
                            case o.d.CSTALK_M:
                            case o.d.CSTALK_L:
                                return [o.c.WORKS_STANDARD, o.c.WORKS_ADVANCED];
                            case o.d.SHARED_STORAGE_1TB:
                            case o.d.SHARED_STORAGE_5TB:
                            case o.d.SHARED_STORAGE_10TB:
                            case o.d.SHARED_STORAGE_25TB:
                            case o.d.SHARED_STORAGE_50TB:
                            case o.d.SHARED_STORAGE_100TB:
                            case o.d.SHARED_STORAGE_500TB:
                            case o.d.BUSINESS_CONTACT_250K:
                            case o.d.BUSINESS_CONTACT_500K:
                            case o.d.BUSINESS_CONTACT_1500K:
                            case o.d.BUSINESS_CONTACT_5000K:
                                return [o.c.WORKS_STANDARD, o.c.WORKS_ADVANCED];
                            case o.d.TRANSITION_TIME_ADD_TYPE1_ONCE:
                            case o.d.TRANSITION_TIME_ADD_TYPE1_MONTHLY:
                                return [o.c.AINOTE_SOLO, o.c.AINOTE_TEAM, o.c.AINOTE_BUSINESS, o.c.AINOTE_ENTERPRISE];
                            default:
                                return []
                        }
                    }(e)
                }
                var a, e, c;
                return a = t, (e = [{
                    key: "toString",
                    value: function() {
                        switch (this.optionProductId) {
                            case o.a.ACV5:
                                return r.a.t("gsaas.option.arcMail");
                            case o.a.ACV4:
                                return r.a.t("gsaas.option.arcMessage");
                            case o.a.COC:
                                return r.a.t("gsaas.option.corpCard");
                            case o.a.OCE1:
                            case o.a.OCE2:
                                return r.a.t("gsaas.option.coedit");
                            case o.a.RECORDING_TRANS_SUMMARY_ONCE_CHARGE:
                                return r.a.t("clovanote.option.onetime");
                            case o.a.RECORDING_TRANS_SUMMARY_MONTHLY_CHARGE:
                                return r.a.t("clovanote.option.monthly");
                            case o.a.TXI:
                                return r.a.t("gsaas.option.taxInvoice");
                            case o.a.PLG:
                                return r.a.t("gsaas.option.pledge");
                            case o.a.RSV:
                                return r.a.t("gsaas.option.reservation");
                            case o.a.MESSAGE_ARCHIVING:
                                return r.a.t("pay.option.message-archive.lbl");
                            case o.a.MAIL_ARCHIVING:
                                return r.a.t("pay.option.mail-archive.lbl");
                            case o.a.DRIVE:
                                return this.subOptionId === o.d.DRIVE_PLUS_STANDARD || this.subOptionId === o.d.DRIVE_PLUS_ADVANCED ? r.a.t("gsaas.option.drivePlus") : r.a.t("pay.option.drive.lbl");
                            case o.a.CSTALK_S:
                                return r.a.t("cxtalk.product.name.s");
                            case o.a.CSTALK_M:
                                return r.a.t("cxtalk.product.name.m");
                            case o.a.CSTALK_L:
                                return r.a.t("cxtalk.product.name.l");
                            case o.a.SHARED_STORAGE:
                                return r.a.t("gsaas.product.sstg");
                            case o.a.BUSINESS_CONTACT:
                                return r.a.t("pay.option.contact.lbl");
                            case o.a.TRANSITION_TIME_ADD_TYPE1_ONCE:
                                return r.a.t("ainote.option.onetime");
                            case o.a.TRANSITION_TIME_ADD_TYPE1_MONTHLY:
                                return r.a.t("ainote.option.monthly");
                            case o.a.TRANSITION_TIME_ADD_TYPE2_ONCE:
                                return r.a.t("ainote.option.montly.6000");
                            case o.a.TRANSITION_TIME_ADD_TYPE2_MONTHLY:
                                return r.a.t("ainote.option.once.6000");
                            default:
                                return ""
                        }
                    }
                }]) && s(a.prototype, e), c && s(a, c), Object.defineProperty(a, "prototype", {
                    writable: !1
                }), t
            }();
            i.archivingMailTrial = new i(o.a.ACV5, o.d.ACV500), i.archivingMail = new i(o.a.ACV5, o.d.ACV501), i.archivingMessageTrial = new i(o.a.ACV4, o.d.ACV400), i.archivingMessage = new i(o.a.ACV4, o.d.ACV401), i.corporationCardTrial = new i(o.a.COC, o.d.COC00), i.corporationCard = new i(o.a.COC, o.d.COC01), i.officeCoEditForCore = new i(o.a.OCE1, o.d.OCE101), i.officeCoEditForDrive = new i(o.a.OCE2, o.d.OCE201), i.recordingTransSummaryOnceCharge = new i(o.a.RECORDING_TRANS_SUMMARY_ONCE_CHARGE, o.d.RECORDING_TRANS_SUMMARY_ONCE_CHARGE), i.recordingTransSummaryMonthlyCharge = new i(o.a.RECORDING_TRANS_SUMMARY_MONTHLY_CHARGE, o.d.RECORDING_TRANS_SUMMARY_MONTHLY_CHARGE), i.taxInvoice = new i(o.a.TXI, o.d.TXI01), i.pledgeTrial = new i(o.a.PLG, o.d.PLG00), i.pledge = new i(o.a.PLG, o.d.PLG01), i.reservationTrial = new i(o.a.RSV, o.d.RSV00), i.reservation = new i(o.a.RSV, o.d.RSV01), i.lwMessageArchiving = new i(o.a.MESSAGE_ARCHIVING, o.d.MESSAGE_ARCHIVING), i.lwMailArchiving = new i(o.a.MAIL_ARCHIVING, o.d.MAIL_ARCHIVING), i.lwDrive = new i(o.a.DRIVE, o.d.DRIVE), i.lwDrivePlusStd = new i(o.a.DRIVE, o.d.DRIVE_PLUS_STANDARD), i.lwDrivePlusAdv = new i(o.a.DRIVE, o.d.DRIVE_PLUS_ADVANCED), i.CSTalkS = new i(o.a.CSTALK_S, o.d.CSTALK_S), i.CSTalkM = new i(o.a.CSTALK_M, o.d.CSTALK_M), i.CSTalkL = new i(o.a.CSTALK_L, o.d.CSTALK_L), i.lwSotrage1TB = new i(o.a.SHARED_STORAGE, o.d.SHARED_STORAGE_1TB), i.lwSotrage5TB = new i(o.a.SHARED_STORAGE, o.d.SHARED_STORAGE_5TB), i.lwSotrage10TB = new i(o.a.SHARED_STORAGE, o.d.SHARED_STORAGE_10TB), i.lwSotrage25TB = new i(o.a.SHARED_STORAGE, o.d.SHARED_STORAGE_25TB), i.lwSotrage50TB = new i(o.a.SHARED_STORAGE, o.d.SHARED_STORAGE_50TB), i.lwSotrage100TB = new i(o.a.SHARED_STORAGE, o.d.SHARED_STORAGE_100TB), i.lwSotrage500TB = new i(o.a.SHARED_STORAGE, o.d.SHARED_STORAGE_500TB), i.lwBizContact250K = new i(o.a.BUSINESS_CONTACT, o.d.BUSINESS_CONTACT_250K), i.lwBizContact500K = new i(o.a.BUSINESS_CONTACT, o.d.BUSINESS_CONTACT_500K), i.lwBizContact1500K = new i(o.a.BUSINESS_CONTACT, o.d.BUSINESS_CONTACT_1500K), i.lwBizContact5000K = new i(o.a.BUSINESS_CONTACT, o.d.BUSINESS_CONTACT_5000K), i.transitionTimeAddOnceType1 = new i(o.a.TRANSITION_TIME_ADD_TYPE1_ONCE, o.d.TRANSITION_TIME_ADD_TYPE1_ONCE), i.transitionTimeAddMonthlyType1 = new i(o.a.TRANSITION_TIME_ADD_TYPE1_MONTHLY, o.d.TRANSITION_TIME_ADD_TYPE1_MONTHLY), i.transitionTimeAddOnceType2 = new i(o.a.TRANSITION_TIME_ADD_TYPE2_ONCE, o.d.TRANSITION_TIME_ADD_TYPE2_ONCE), i.transitionTimeAddMonthlyType2 = new i(o.a.TRANSITION_TIME_ADD_TYPE2_MONTHLY, o.d.TRANSITION_TIME_ADD_TYPE2_MONTHLY)
        },
        2631: function(t, a, e) {
            "use strict";
            e.r(a);
            var r = e(0),
                n = e.n(r),
                o = e(214),
                c = e(7),
                s = e.n(c),
                u = e(140),
                i = e(139),
                d = e(1962),
                l = e(28),
                p = e(69),
                _ = e(1752),
                T = e(6),
                E = e(15),
                A = e(25),
                f = e(175),
                S = e(1693),
                m = e(4),
                N = e(1707),
                g = e(1766),
                R = e(1692),
                O = e(1717),
                b = e(85),
                I = e.n(b),
                y = e(10),
                D = e(52),
                C = e(29),
                v = e(145),
                h = e(2054),
                P = e(217),
                M = e(78),
                G = e(1736),
                w = T.a.REGION,
                L = ["SUSPENDED_ADMIN", "SUSPENDED_OVERDUE"],
                j = function(t, a) {
                    return L.includes(t.status) === L.includes(a.status)
                };

            function B(t) {
                var a = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Object.keys(t[0]),
                    e = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : function() {
                        return !0
                    },
                    r = arguments.length > 3 ? arguments[3] : void 0,
                    n = arguments.length > 4 ? arguments[4] : void 0;
                if (!t.length) return [];
                if (n) {
                    var o = function(t) {
                        return u.DateTime.fromMillis(t).endOf("day")
                    };
                    if (!(null == (t = t.filter((function(t) {
                            var a = u.DateTime.fromFormat(t.usedDate, "yyyy-MM-dd").toMillis();
                            return o(a) >= o(n)
                        }))) ? void 0 : t.length)) return []
                }
                var c = [];
                return t.forEach((function(t, n) {
                    var o = u.DateTime.fromFormat(t.usedDate, "yyyy-MM-dd"),
                        s = u.DateTime.fromFormat(t.usedDate, "yyyy-MM-dd").toMillis();
                    if (0 !== n) {
                        var i = c[c.length - 1],
                            d = a.every((function(a) {
                                return t[a] === i[a] && e(t, i)
                            })),
                            l = o.diff(u.DateTime.fromMillis(i.usageEndYmd), "days").toObject().days;
                        d && (Object(G.b)(t.optionProductId) || 1 === l) ? (i.usageEndYmd = s, r && i[r] && (i[r] = i[r] + t[r])) : c.push(Object.assign(Object.assign({}, t), {
                            usageEndYmd: s
                        }))
                    } else c.push(Object.assign(Object.assign({}, t), {
                        usageEndYmd: s
                    }))
                })), c
            }

            function H(t, a) {
                return "TRIAL" === t ? 0 : "MONTHLY" === t ? null == a ? void 0 : a.monthlyPrice : null == a ? void 0 : a.yearlyPrice
            }

            function V(t, a, e, r) {
                return "jp" === w ? Object(M.j)(Object(M.a)(a)) ? [p.e.FREE_LICENSE, p.e.TRIAL_LICENSE].includes(e) ? "-" : Object(v.b)("monthly.table.unitPrice.license.jp", {
                    unitPrice: t,
                    context: C.a.ENT_LINE_TAIWAN ? "TWD" : void 0
                }) : m.d.SHARED_STORAGE === a && r ? Object(v.b)("monthly.table.unitPrice.tb.jp", {
                    unitPrice: t,
                    n: Object(N.g)(r),
                    context: C.a.ENT_LINE_TAIWAN ? "TWD" : void 0
                }) : m.d.BUSINESS_CONTACT === a && r ? Object(v.b)("monthly.table.unitPrice.contacts.jp", {
                    unitPrice: t,
                    n: Object(N.g)(r),
                    context: C.a.ENT_LINE_TAIWAN ? "TWD" : void 0
                }) : Object(G.b)(a) ? Object(v.b)("item.usage.unitprice", {
                    unitPrice: t
                }) : Object(M.e)(a) ? Object(v.b)("pay.billinghistory.contents.yen", {
                    n: t
                }) : m.e.WORKS === Object(M.a)(a) && e === p.e.ANNUAL_LICENSE ? Object(v.b)("monthly.table.unitPrice.license.jp", {
                    unitPrice: t,
                    context: C.a.ENT_LINE_TAIWAN ? "TWD" : void 0
                }) : Object(v.b)("monthly.table.unitPrice.user.jp", {
                    unitPrice: t,
                    context: C.a.ENT_LINE_TAIWAN ? "TWD" : void 0
                }) : h.a.corporationCard.optionProductId === a || Object(G.b)(a) ? Object(v.b)("monthly.table.unitPrice.pieces", {
                    unitPrice: t,
                    context: C.a.ENT_LINE_TAIWAN ? "TWD" : void 0
                }) : h.a.taxInvoice.optionProductId === a ? Object(v.b)("monthly.table.unitPrice.times", {
                    unitPrice: t,
                    context: C.a.ENT_LINE_TAIWAN ? "TWD" : void 0
                }) : [P.a.clovaNote.productGroupId, P.a.storage.productGroupId].includes(Object(M.a)(a)) ? Object(v.b)("monthly.table.unitPrice.priceOnly", {
                    unitPrice: t,
                    context: C.a.ENT_LINE_TAIWAN ? "TWD" : void 0
                }) : Object(v.b)("monthly.table.unitPrice.user", {
                    unitPrice: t,
                    context: C.a.ENT_LINE_TAIWAN ? "TWD" : void 0
                })
            }

            function Y(t, a, e) {
                return Object.values(m.f).includes(a) && [m.e.NOTE, m.e.STORAGE, m.e.NOTE_AI].includes(Object(M.a)(a)) || Object(M.i)(a) ? "-" : h.a.corporationCard.optionProductId === a || Object(M.j)(a) || [p.e.FREE_LICENSE, p.e.MONTHLY_LICENSE, p.e.ANNUAL_LICENSE, p.e.ANNUAL_PREPAY_LICENSE].includes(e) || Object(G.b)(a) ? Object(v.b)("monthly.table.usedAmount.pieces", {
                    n: t
                }) : h.a.taxInvoice.optionProductId === a ? Object(v.b)("monthly.table.usedAmount.times", {
                    n: t
                }) : Object(v.b)("monthly.table.usedAmount.user", {
                    n: t
                })
            }

            function K(t, a) {
                var e = [],
                    r = [],
                    n = [];
                return t.forEach((function(t) {
                    D.b[t.productGroupId] < D.b[a] ? e.push(t) : D.b[t.productGroupId] === D.b[a] ? r.push(t) : n.push(t)
                })), {
                    usage1: e,
                    usage2: r,
                    usage3: n
                }
            }
            var U, x, k = T.a.PAY_URL,
                F = function(t) {
                    var a = t.query,
                        e = t.data,
                        r = Object(i.a)().t,
                        c = Object(O.b)({
                            href: "".concat(k, "/usage/optionPlusCsv.download")
                        });
                    return e ? n.a.createElement(n.a.Fragment, null, n.a.createElement("div", {
                        className: "sub_header"
                    }, n.a.createElement("h4", {
                        className: "sub_title"
                    }, r("monthly.table.optionplus"), n.a.createElement(o.c, null, n.a.createElement(o.c.Message, null, n.a.createElement(R.a, {
                        i18nKey: "pay.usagehistory.tooltip1.desc"
                    })))), n.a.createElement("div", {
                        className: "task"
                    }, n.a.createElement("a", {
                        href: "#",
                        className: "link",
                        onClick: function(t) {
                            if (t.preventDefault(), a) {
                                var e = function(t) {
                                    return {
                                        method: "get",
                                        headers: {
                                            accept: "text/csv,application/vnd.ms-excel;"
                                        },
                                        responseType: "blob",
                                        params: {
                                            year: t.year,
                                            month: t.month
                                        },
                                        paramsSerializer: function(t) {
                                            return I.a.stringify(t)
                                        }
                                    }
                                }({
                                    year: a.year,
                                    month: a.month
                                });
                                c(e)
                            }
                        }
                    }, r("monthly.table.optionplus.download")))), n.a.createElement("div", {
                        className: "lw_table tb_cols_multihead"
                    }, n.a.createElement("div", {
                        className: "lw_tr thead"
                    }, n.a.createElement("div", {
                        className: "lw_th"
                    }, r("monthly.table.period")), n.a.createElement("div", {
                        className: "lw_th"
                    }, r("monthly.table.appName")), n.a.createElement("div", {
                        className: "lw_th"
                    }, r("purchase.products.checkout.productName"))), e.map((function(t) {
                        var a, e = t.usedDate,
                            o = t.usageEndYmd,
                            c = t.appName,
                            s = t.productId,
                            i = t.ecoAppProducts,
                            d = t.licenseCount,
                            l = "".concat(null === (a = i.find((function(t) {
                                return t.productId === s
                            }))) || void 0 === a ? void 0 : a.productName).concat(d ? " / ".concat(r("usagestatus.product.renewal.licensenum", {
                                licensenum: d
                            })) : "");
                        return n.a.createElement("div", {
                            className: "lw_tr"
                        }, n.a.createElement("div", {
                            className: "lw_td",
                            title: r("monthly.table.period")
                        }, "".concat(u.DateTime.fromFormat(e, "yyyy-MM-dd").toFormat("yyyy.MM.dd"), " ~ ").concat(u.DateTime.fromMillis(o).toFormat("yyyy.MM.dd"))), n.a.createElement("div", {
                            className: "lw_td",
                            title: r("monthly.table.appName")
                        }, c), n.a.createElement("div", {
                            className: "lw_td",
                            title: r("purchase.products.checkout.productName")
                        }, l))
                    }))), n.a.createElement("ul", {
                        className: "lw_note_list"
                    }, n.a.createElement("li", null, r("monthly.table.optionplus.guide")))) : null
                },
                W = e(1704);

            function Z(t) {
                return (Z = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                    return typeof t
                } : function(t) {
                    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                })(t)
            }

            function J(t, a, e) {
                return (a = function(t) {
                    var a = function(t, a) {
                        if ("object" != Z(t) || !t) return t;
                        var e = t[Symbol.toPrimitive];
                        if (void 0 !== e) {
                            var r = e.call(t, a || "default");
                            if ("object" != Z(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === a ? String : Number)(t)
                    }(t, "string");
                    return "symbol" == Z(a) ? a : a + ""
                }(a)) in t ? Object.defineProperty(t, a, {
                    value: e,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[a] = e, t
            }
            var q = (J(U = {}, m.f.COR_FR, y.a.t("gsaas.plan.free")), J(U, m.f.COR_LT, y.a.t("gsaas.plan.lite")), J(U, m.f.COR_STD, y.a.t("gsaas.plan.standard")), J(U, m.f.COR_STD_P, y.a.t("gsaas.plan.standardPlus")), J(U, m.f.COR_T, y.a.t("pay.usagestatus.dashboard.attr.trial_kr")), J(U, m.f.DRV_LT, y.a.t("gsaas.plan.lite")), J(U, m.f.DRV_STD, y.a.t("gsaas.plan.standard")), J(U, m.f.DRV_STD_P, y.a.t("gsaas.plan.standardPlus")), J(U, m.f.DRV_T, y.a.t("pay.usagestatus.dashboard.attr.trial_kr")), J(U, m.f.CNT_LT, y.a.t("gsaas.plan.lite")), J(U, m.f.CNT_TM, y.a.t("gsaas.plan.team")), J(U, m.f.CNT_BZ, y.a.t("gsaas.plan.business")), J(U, m.f.CNT_BZP, y.a.t("clovanote.product.plan.bizplus")), J(U, m.f.CNT_ENT, y.a.t("gsaas.plan.enterprise")), J(U, m.f.CNT_T, y.a.t("pay.usagestatus.dashboard.attr.trial_kr")), J(U, m.f.APP_STD, y.a.t("app_info_paid")), J(U, m.f.APP_T, y.a.t("pay.usagestatus.dashboard.attr.trial_kr")), J(U, m.f.ATT_STD, y.a.t("app_info_paid")), J(U, m.f.ATT_T, y.a.t("pay.usagestatus.dashboard.attr.trial_kr")), J(U, m.f.PAY_STD, y.a.t("app_info_paid")), J(U, m.f.PAY_T, y.a.t("pay.usagestatus.dashboard.attr.trial_kr")), J(U, m.f.FIN_STD, y.a.t("app_info_paid")), J(U, m.f.FIN_T, y.a.t("pay.usagestatus.dashboard.attr.trial_kr")), J(U, m.f.STG_1T, "1TB"), J(U, m.f.STG_5T, "5TB"), J(U, m.f.STG_10T, "10TB"), J(U, m.f.STG_25T, "25TB"), J(U, m.f.STG_50T, "50TB"), J(U, m.f.STG_100T, "100TB"), J(U, m.f.STG_500T, "500TB"), J(U, m.f.WORKS_FREE, y.a.t("pay.word.item.free.extension")), J(U, m.f.WORKS_STANDARD_TRIAL, "".concat(y.a.t("pay.word.item.standard.extension"), " ").concat(y.a.t("usagestatus.product.trial.jp"))), J(U, m.f.WORKS_STANDARD, y.a.t("pay.word.item.standard.extension")), J(U, m.f.WORKS_ADVANCED_TRIAL, "".concat(y.a.t("pay.word.item.advanced.extension"), " ").concat(y.a.t("usagestatus.product.trial.jp"))), J(U, m.f.WORKS_ADVANCED, y.a.t("pay.word.item.advanced.extension")), J(U, m.f.ROGER_FREE, y.a.t("pay.word.item.free.extension")), J(U, m.f.ROGER_STANDARD_TRIAL, "".concat(y.a.t("pay.word.item.standard.extension"), " ").concat(y.a.t("usagestatus.product.trial.jp"))), J(U, m.f.ROGER_STANDARD, y.a.t("pay.word.item.standard.extension")), J(U, m.f.ROGER_ADVANCED_TRIAL, "".concat(y.a.t("pay.word.item.advanced.extension"), " ").concat(y.a.t("usagestatus.product.trial.jp"))), J(U, m.f.ROGER_ADVANCED, y.a.t("pay.word.item.advanced.extension")), J(U, m.f.AINOTE_FREE, y.a.t("ainote.free.plan.name")), J(U, m.f.AINOTE_SOLO, y.a.t("ainote.solo.plan.name")), J(U, m.f.AINOTE_SOLO_TRIAL, "".concat(y.a.t("ainote.solo.plan.name"), " ").concat(y.a.t("usagestatus.product.trial.jp"))), J(U, m.f.AINOTE_TEAM, y.a.t("ainote.team.plan.name")), J(U, m.f.AINOTE_TEAM_TRIAL, "".concat(y.a.t("ainote.team.plan.name"), " ").concat(y.a.t("usagestatus.product.trial.jp"))), J(U, m.f.AINOTE_BUSINESS, y.a.t("ainote.business.plan.name")), J(U, m.f.AINOTE_BUSINESS_TRIAL, "".concat(y.a.t("ainote.business.plan.name"), " ").concat(y.a.t("usagestatus.product.trial.jp"))), J(U, m.f.AINOTE_ENTERPRISE, y.a.t("ainote.enterprise.plan.name")), J(U, m.f.AINOTE_ENTERPRISE_TRIAL, "".concat(y.a.t("ainote.enterprise.plan.name"), " ").concat(y.a.t("usagestatus.product.trial.jp"))), U),
                z = (J(x = {}, h.a.archivingMessageTrial.subOptionId, "".concat(y.a.t("gsaas.option.arcMessage"), " ").concat(y.a.t("pay.usagestatus.dashboard.attr.trial_kr"))), J(x, h.a.archivingMessage.subOptionId, y.a.t("gsaas.option.arcMessage")), J(x, h.a.archivingMailTrial.subOptionId, "".concat(y.a.t("gsaas.option.arcMail"), " ").concat(y.a.t("pay.usagestatus.dashboard.attr.trial_kr"))), J(x, h.a.archivingMail.subOptionId, y.a.t("gsaas.option.arcMail")), J(x, h.a.officeCoEditForCore.subOptionId, y.a.t("gsaas.option.coedit")), J(x, h.a.officeCoEditForDrive.subOptionId, y.a.t("gsaas.option.coedit")), J(x, h.a.recordingTransSummaryOnceCharge.subOptionId, y.a.t("clovanote.option.onetime")), J(x, h.a.recordingTransSummaryMonthlyCharge.subOptionId, y.a.t("clovanote.option.monthly")), J(x, h.a.taxInvoice.subOptionId, y.a.t("gsaas.option.taxInvoice")), J(x, h.a.pledgeTrial.subOptionId, "".concat(y.a.t("gsaas.option.pledge"), " ").concat(y.a.t("pay.usagestatus.dashboard.attr.trial_kr"))), J(x, h.a.pledge.subOptionId, y.a.t("gsaas.option.pledge")), J(x, h.a.reservationTrial.subOptionId, "".concat(y.a.t("gsaas.option.reservation"), " ").concat(y.a.t("pay.usagestatus.dashboard.attr.trial_kr"))), J(x, h.a.reservation.subOptionId, y.a.t("gsaas.option.reservation")), J(x, h.a.corporationCardTrial.subOptionId, "".concat(y.a.t("gsaas.option.corpCard"), " ").concat(y.a.t("pay.usagestatus.dashboard.attr.trial_kr"))), J(x, h.a.corporationCard.subOptionId, y.a.t("gsaas.option.corpCard")), J(x, m.g.MESSAGE_ARCHIVING, y.a.t("pay.option.message-archive.lbl")), J(x, m.g.MAIL_ARCHIVING, y.a.t("pay.option.mail-archive.lbl")), J(x, m.g.DRIVE, y.a.t("pay.option.drive.lbl")), J(x, m.g.DRIVE_PLUS_STANDARD, y.a.t("gsaas.option.drivePlus")), J(x, m.g.DRIVE_PLUS_ADVANCED, y.a.t("gsaas.option.drivePlus")), J(x, m.g.CSTALK_S, y.a.t("cxtalk.product.name.s")), J(x, m.g.CSTALK_M, y.a.t("cxtalk.product.name.m")), J(x, m.g.CSTALK_L, y.a.t("cxtalk.product.name.l")), J(x, m.g.SHARED_STORAGE_1TB, y.a.t("gsaas.product.sstg")), J(x, m.g.SHARED_STORAGE_5TB, y.a.t("gsaas.product.sstg")), J(x, m.g.SHARED_STORAGE_10TB, y.a.t("gsaas.product.sstg")), J(x, m.g.SHARED_STORAGE_25TB, y.a.t("gsaas.product.sstg")), J(x, m.g.SHARED_STORAGE_50TB, y.a.t("gsaas.product.sstg")), J(x, m.g.SHARED_STORAGE_100TB, y.a.t("gsaas.product.sstg")), J(x, m.g.SHARED_STORAGE_500TB, y.a.t("gsaas.product.sstg")), J(x, m.g.BUSINESS_CONTACT_250K, y.a.t("pay.option.contact.lbl")), J(x, m.g.BUSINESS_CONTACT_500K, y.a.t("pay.option.contact.lbl")), J(x, m.g.BUSINESS_CONTACT_1500K, y.a.t("pay.option.contact.lbl")), J(x, m.g.BUSINESS_CONTACT_5000K, y.a.t("pay.option.contact.lbl")), J(x, m.g.TRANSITION_TIME_ADD_TYPE1_ONCE, y.a.t("ainote.option.onetime")), J(x, m.g.TRANSITION_TIME_ADD_TYPE1_MONTHLY, y.a.t("ainote.option.monthly")), J(x, m.g.TRANSITION_TIME_ADD_TYPE2_ONCE, y.a.t("ainote.option.montly.6000")), J(x, m.g.TRANSITION_TIME_ADD_TYPE2_MONTHLY, y.a.t("ainote.option.once.6000")), x),
                X = {
                    FREE: "-",
                    FREE_LICENSE: "-",
                    TRIAL: "-",
                    TRIAL_LICENSE: "-",
                    MONTHLY: y.a.t("monthly.table.contract.monthly"),
                    MONTHLY_LICENSE: y.a.t("monthly.table.contract.monthly"),
                    ANNUAL: y.a.t("monthly.table.contract.annual"),
                    ANNUAL_LICENSE: y.a.t("monthly.table.contract.annual"),
                    ANNUAL_PREPAY: y.a.t("pay.word.contract.annualprepaid"),
                    ANNUAL_PREPAY_LICENSE: y.a.t("pay.word.contract.annualprepaid")
                },
                $ = T.a.REGION,
                Q = function(t) {
                    var a = t.productGroupId,
                        e = t.basicUsages,
                        r = t.optionsUsages,
                        c = Object(i.a)().t,
                        s = Object(E.e)().data.partnership;
                    return e.length ? n.a.createElement(n.a.Fragment, null, n.a.createElement("div", {
                        className: "sub_header"
                    }, n.a.createElement("h4", {
                        className: "sub_title"
                    }, N.d[a])), n.a.createElement("div", {
                        className: "lw_table tb_cols_multihead"
                    }, n.a.createElement("div", {
                        className: "lw_tr thead"
                    }, n.a.createElement("div", {
                        className: "lw_th period"
                    }, c("monthly.table.period")), n.a.createElement("div", {
                        className: "lw_th"
                    }, c("monthly.table.type")), n.a.createElement("div", {
                        className: "lw_th"
                    }, c("monthly.table.name")), n.a.createElement("div", {
                        className: "lw_th"
                    }, c("monthly.table.contract")), !s && n.a.createElement("div", {
                        className: "lw_th"
                    }, c("monthly.table.unitPrice")), n.a.createElement("div", {
                        className: "lw_th"
                    }, c("monthly.table.usedAmount"))), e.map((function(t) {
                        var a = t.usedDate,
                            e = t.usageEndYmd,
                            r = t.productId,
                            i = t.plan,
                            d = t.priceInfo,
                            l = t.licenseCount,
                            p = t.memberCount,
                            _ = t.status;
                        return n.a.createElement("div", {
                            key: "".concat(r).concat(a),
                            className: "lw_tr"
                        }, n.a.createElement("div", {
                            className: "lw_td period",
                            title: c("monthly.table.period")
                        }, "".concat(u.DateTime.fromFormat(a, "yyyy-MM-dd").toFormat("yyyy.MM.dd"), " ~ ").concat(u.DateTime.fromMillis(e).toFormat("yyyy.MM.dd")), "jp" === $ && ["SUSPENDED_ADMIN", "SUSPENDED_OVERDUE"].includes(_) && n.a.createElement(n.a.Fragment, null, " ", n.a.createElement(o.c, {
                            icon: n.a.createElement(o.b, {
                                className: "ico_warn_tip"
                            })
                        }, n.a.createElement(o.c.Message, null, n.a.createElement(R.a, {
                            i18nKey: "monthly.table.suspend.tooltip",
                            components: [n.a.createElement("strong", null)]
                        }))))), n.a.createElement("div", {
                            className: "lw_td",
                            title: c("monthly.table.type")
                        }, c("monthly.table.type.plan")), n.a.createElement("div", {
                            className: "lw_td",
                            title: c("monthly.table.name")
                        }, q[r]), n.a.createElement("div", {
                            className: "lw_td",
                            title: c("monthly.table.contract")
                        }, X[i]), !s && n.a.createElement("div", {
                            className: "lw_td",
                            title: c("monthly.table.unitPrice")
                        }, "FREE" === i || "TRIAL" === i ? "-" : V(Object(W.a)(H(i, d)), r, i)), n.a.createElement("div", {
                            className: "lw_td",
                            title: c("monthly.table.usedAmount")
                        }, Y(Object(W.a)(null != l ? l : p), r, i)))
                    })), r.map((function(t) {
                        var a, e, r, i = t.usedDate,
                            d = t.usageEndYmd,
                            l = t.optionProductId,
                            _ = t.subOptionId,
                            T = t.plan,
                            E = t.priceInfo,
                            A = t.licenseCount,
                            f = t.memberCount,
                            S = t.usageCount,
                            g = t.quantity,
                            O = t.status;
                        return n.a.createElement("div", {
                            key: "".concat(l).concat(i),
                            className: "lw_tr"
                        }, n.a.createElement("div", {
                            className: "lw_td period",
                            title: c("monthly.table.period")
                        }, "".concat(u.DateTime.fromFormat(i, "yyyy-MM-dd").toFormat("yyyy.MM.dd"), " ~ ").concat(u.DateTime.fromMillis(d).toFormat("yyyy.MM.dd")), "jp" === $ && ["SUSPENDED_ADMIN", "SUSPENDED_OVERDUE"].includes(O) && n.a.createElement(n.a.Fragment, null, " ", n.a.createElement(o.c, {
                            icon: n.a.createElement(o.b, {
                                className: "ico_warn_tip"
                            })
                        }, n.a.createElement(o.c.Message, null, n.a.createElement(R.a, {
                            i18nKey: "monthly.table.suspend.tooltip",
                            components: [n.a.createElement("strong", null)]
                        }))))), n.a.createElement("div", {
                            className: "lw_td",
                            title: c("monthly.table.type")
                        }, c("monthly.table.type.option")), n.a.createElement("div", {
                            className: "lw_td",
                            title: c("monthly.table.name")
                        }, z[_], "jp" === $ && [p.e.TRIAL, p.e.TRIAL_LICENSE].includes(T) ? " ".concat(c("usagestatus.product.trial.jp")) : "", Object(m.n)(l) ? " (".concat(Object(N.f)(_), ")") : ""), n.a.createElement("div", {
                            className: "lw_td",
                            title: c("monthly.table.contract")
                        }, X[T]), !s && n.a.createElement("div", {
                            className: "lw_td",
                            title: c("monthly.table.unitPrice")
                        }, "FREE" === T || "TRIAL" === T ? "-" : V(Object(W.a)(H(T, E)), l, T, _)), n.a.createElement("div", {
                            className: "lw_td",
                            title: c("monthly.table.usedAmount")
                        }, Y(Object(W.a)(null !== (r = null !== (e = null !== (a = null != A ? A : f) && void 0 !== a ? a : S) && void 0 !== e ? e : g) && void 0 !== r ? r : 0), l, T)))
                    })))) : null
                };

            function tt(t) {
                return (tt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                    return typeof t
                } : function(t) {
                    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                })(t)
            }

            function at(t) {
                return function(t) {
                    if (Array.isArray(t)) return ot(t)
                }(t) || function(t) {
                    if ("undefined" != typeof Symbol && null != t[Symbol.iterator] || null != t["@@iterator"]) return Array.from(t)
                }(t) || nt(t) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function et(t, a, e) {
                return (a = function(t) {
                    var a = function(t, a) {
                        if ("object" != tt(t) || !t) return t;
                        var e = t[Symbol.toPrimitive];
                        if (void 0 !== e) {
                            var r = e.call(t, a || "default");
                            if ("object" != tt(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === a ? String : Number)(t)
                    }(t, "string");
                    return "symbol" == tt(a) ? a : a + ""
                }(a)) in t ? Object.defineProperty(t, a, {
                    value: e,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[a] = e, t
            }

            function rt(t, a) {
                return function(t) {
                    if (Array.isArray(t)) return t
                }(t) || function(t, a) {
                    var e = null == t ? null : "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
                    if (null != e) {
                        var r, n, o, c, s = [],
                            u = !0,
                            i = !1;
                        try {
                            if (o = (e = e.call(t)).next, 0 === a) {
                                if (Object(e) !== e) return;
                                u = !1
                            } else
                                for (; !(u = (r = o.call(e)).done) && (s.push(r.value), s.length !== a); u = !0);
                        } catch (t) {
                            i = !0, n = t
                        } finally {
                            try {
                                if (!u && null != e.return && (c = e.return(), Object(c) !== c)) return
                            } finally {
                                if (i) throw n
                            }
                        }
                        return s
                    }
                }(t, a) || nt(t, a) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function nt(t, a) {
                if (t) {
                    if ("string" == typeof t) return ot(t, a);
                    var e = {}.toString.call(t).slice(8, -1);
                    return "Object" === e && t.constructor && (e = t.constructor.name), "Map" === e || "Set" === e ? Array.from(t) : "Arguments" === e || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(e) ? ot(t, a) : void 0
                }
            }

            function ot(t, a) {
                (null == a || a > t.length) && (a = t.length);
                for (var e = 0, r = Array(a); e < a; e++) r[e] = t[e];
                return r
            }
            var ct = function(t, a, e, r) {
                    return new(e || (e = Promise))((function(n, o) {
                        function c(t) {
                            try {
                                u(r.next(t))
                            } catch (t) {
                                o(t)
                            }
                        }

                        function s(t) {
                            try {
                                u(r.throw(t))
                            } catch (t) {
                                o(t)
                            }
                        }

                        function u(t) {
                            var a;
                            t.done ? n(t.value) : (a = t.value, a instanceof e ? a : new e((function(t) {
                                t(a)
                            }))).then(c, s)
                        }
                        u((r = r.apply(t, a || [])).next())
                    }))
                },
                st = T.a.REGION,
                ut = [m.e.CORE, m.e.DRIVE, m.e.NOTE, m.e.APPROVAL, m.e.ATTENDANCE, m.e.PAYROLL, m.e.FINANCE, m.e.STORAGE, m.e.WORKS, m.e.ROGER, m.e.NOTE_AI],
                it = [m.d.ACV4, m.d.ACV5, m.d.OCE1, m.d.PLG, m.d.RSV, m.d.OCE2, m.d.COC, m.d.MAIL_ARCHIVING, m.d.MESSAGE_ARCHIVING, m.d.DRIVE, m.d.CSTALK_S, m.d.CSTALK_M, m.d.CSTALK_L],
                dt = [m.d.TXI, m.d.SHARED_STORAGE, m.d.BUSINESS_CONTACT],
                lt = [m.d.RECORDING_TRANS_SUMMARY_ONCE_CHARGE, m.d.RECORDING_TRANS_SUMMARY_MONTHLY_CHARGE, m.d.TRANSITION_TIME_ADD_TYPE1_ONCE, m.d.TRANSITION_TIME_ADD_TYPE1_MONTHLY, m.d.TRANSITION_TIME_ADD_TYPE2_ONCE, m.d.TRANSITION_TIME_ADD_TYPE2_MONTHLY],
                pt = ["productId", "plan", "priceInfo", "memberCount", "licenseCount"],
                _t = ["productId", "plan", "priceInfo"];
            a.default = function() {
                var t, a, e = Object(i.a)().t,
                    c = Object(E.e)().data,
                    T = c.connectionInfos.ncp.connected,
                    R = c.registerYmdt,
                    O = c.region,
                    b = rt(Object(r.useState)((function() {
                        var t = u.DateTime.local();
                        return {
                            year: t.year,
                            month: t.month
                        }
                    })), 2),
                    I = b[0],
                    y = b[1],
                    D = rt(Object(r.useState)((function() {
                        var t = u.DateTime.local();
                        return et({}, t.year, [t.month])
                    })), 2),
                    C = D[0],
                    v = D[1],
                    h = rt(Object(r.useState)(""), 2),
                    P = h[0],
                    M = h[1],
                    G = rt(Object(r.useState)({
                        basicProduct: []
                    }), 2),
                    w = G[0],
                    L = G[1],
                    H = rt(Object(r.useState)(null), 2),
                    V = H[0],
                    Y = H[1],
                    U = rt(Object(r.useState)(), 2),
                    x = U[0],
                    k = U[1],
                    W = [""].concat(at(ut.filter((function(t) {
                        return w.basicProduct.some((function(a) {
                            return a.productGroupId === t
                        }))
                    })))),
                    Z = 0 === w.basicProduct.length && (void 0 === w.optionProduct || 0 === w.optionProduct.length) && void 0 === w.optionPlus;
                return Object(r.useEffect)((function() {
                    ct(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                        var a, e, r;
                        return regeneratorRuntime.wrap((function(t) {
                            for (;;) switch (t.prev = t.next) {
                                case 0:
                                    return t.prev = 0, f.a.show(), t.next = 4, ct(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                        var a, e, r, n, o;
                                        return regeneratorRuntime.wrap((function(t) {
                                            for (;;) switch (t.prev = t.next) {
                                                case 0:
                                                    if (I) {
                                                        t.next = 2;
                                                        break
                                                    }
                                                    return t.abrupt("return", []);
                                                case 2:
                                                    return t.next = 4, p.g.getBasicUsages(I).then((function(t) {
                                                        var a = {};
                                                        return t ? _.a.serial(null == t ? void 0 : t.filter((function(t) {
                                                            return t.productGroupId !== m.e.WHALESPACE
                                                        })).map((function(t) {
                                                            return function() {
                                                                return a[t.productId] ? Object.assign(Object.assign({}, a[t.productId]), t) : p.g.getProduct(t.productGroupId, t.productId).then((function(e) {
                                                                    return a[t.productId] = e.data, Object.assign(Object.assign({}, e.data), t)
                                                                }))
                                                            }
                                                        }))) : []
                                                    }));
                                                case 4:
                                                    return a = t.sent, e = K(a, "jp" === O ? m.e.NOTE_AI : m.e.NOTE), r = e.usage1, n = e.usage2, o = e.usage3, t.abrupt("return", [].concat(at(B(r, pt, j, void 0, x ? u.DateTime.fromISO(x).toMillis() : void 0)), at(B(n, _t, (function(t, a) {
                                                        return t.productId === a.productId && t.productId === m.f.CNT_ENT ? pt.every((function(e) {
                                                            return t[e] === a[e]
                                                        })) && j(t, a) : j(t, a)
                                                    }), void 0, x ? u.DateTime.fromISO(x).toMillis() : void 0)), at(B(o, pt, j, void 0, x ? u.DateTime.fromISO(x).toMillis() : void 0))));
                                                case 7:
                                                case "end":
                                                    return t.stop()
                                            }
                                        }), t)
                                    })));
                                case 4:
                                    return a = t.sent, t.next = 7, ct(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                        var a, e, r, n, o, c, u;
                                        return regeneratorRuntime.wrap((function(t) {
                                            for (;;) switch (t.prev = t.next) {
                                                case 0:
                                                    if (I) {
                                                        t.next = 2;
                                                        break
                                                    }
                                                    return t.abrupt("return", void 0);
                                                case 2:
                                                    return a = ["optionProductId", "subOptionId", "plan", "priceInfo", "memberCount", "quantity", "usageCount", "licenseCount"], t.next = 5, p.g.getOptionProductUsages(I);
                                                case 5:
                                                    return e = t.sent, t.next = 8, Promise.all(s.a.uniqBy(e, "subOptionId").map((function(t) {
                                                        return ct(void 0, void 0, void 0, regeneratorRuntime.mark((function a() {
                                                            var e, r, n, o, c;
                                                            return regeneratorRuntime.wrap((function(a) {
                                                                for (;;) switch (a.prev = a.next) {
                                                                    case 0:
                                                                        return e = t.productGroupId, r = t.optionProductId, n = t.subOptionId, a.next = 3, p.g.getOptionProductDetail(e, r, n);
                                                                    case 3:
                                                                        return o = a.sent, c = o.data, a.abrupt("return", c);
                                                                    case 6:
                                                                    case "end":
                                                                        return a.stop()
                                                                }
                                                            }), a)
                                                        })))
                                                    })));
                                                case 8:
                                                    return r = t.sent, n = e.map((function(t) {
                                                        return Object.assign(Object.assign({}, t), r.find((function(a) {
                                                            return a.subOptionId === t.subOptionId
                                                        })))
                                                    })), o = it.reduce((function(t, e) {
                                                        var r = B(n.filter((function(t) {
                                                            return t.optionProductId === e
                                                        })), a, j);
                                                        return t.concat(r)
                                                    }), []), c = dt.reduce((function(t, a) {
                                                        var e = B(n.filter((function(t) {
                                                            return t.optionProductId === a
                                                        })), ["optionProductId", "subOptionId", "plan", "priceInfo"], (function(t, a) {
                                                            return t.subOptionId === a.subOptionId && j(t, a)
                                                        }), "usageCount");
                                                        return t.concat(e)
                                                    }), []), u = lt.reduce((function(t, a) {
                                                        var e = B(n.filter((function(t) {
                                                            return t.optionProductId === a
                                                        })), ["optionProductId", "subOptionId", "plan", "priceInfo"], (function(t, a) {
                                                            return t.subOptionId === a.subOptionId && j(t, a)
                                                        }), "usageCount");
                                                        return t.concat(e)
                                                    }), []), t.abrupt("return", [].concat(at(o), at(c), at(u)));
                                                case 14:
                                                case "end":
                                                    return t.stop()
                                            }
                                        }), t)
                                    })));
                                case 7:
                                    return e = t.sent, t.next = 10, ct(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                        var a, e, r, n, o, c, i, l;
                                        return regeneratorRuntime.wrap((function(t) {
                                            for (;;) switch (t.prev = t.next) {
                                                case 0:
                                                    if (I) {
                                                        t.next = 2;
                                                        break
                                                    }
                                                    return t.abrupt("return", void 0);
                                                case 2:
                                                    return a = ["appKey", "productId", "licenseCount"], t.prev = 3, t.next = 6, p.g.getOptionPlusUsage(I);
                                                case 6:
                                                    if (e = t.sent, 0 !== (r = e.data.ecoAppUsages).length) {
                                                        t.next = 10;
                                                        break
                                                    }
                                                    return t.abrupt("return", void 0);
                                                case 10:
                                                    return t.next = 12, Promise.all(s.a.uniqBy(r, "appKey").map((function(t) {
                                                        return ct(void 0, void 0, void 0, regeneratorRuntime.mark((function a() {
                                                            var e, r;
                                                            return regeneratorRuntime.wrap((function(a) {
                                                                for (;;) switch (a.prev = a.next) {
                                                                    case 0:
                                                                        return e = t.appKey, a.next = 3, d.a.getAppProducts(e);
                                                                    case 3:
                                                                        return r = a.sent, a.abrupt("return", r);
                                                                    case 5:
                                                                    case "end":
                                                                        return a.stop()
                                                                }
                                                            }), a)
                                                        })))
                                                    })));
                                                case 12:
                                                    return n = t.sent, o = r.sort((function(t, a) {
                                                        var e = u.DateTime.fromFormat(t.usedDate, "yyyy-MM-dd").toMillis() - u.DateTime.fromFormat(a.usedDate, "yyyy-MM-dd").toMillis();
                                                        return 0 !== e ? e : t.productId - a.productId
                                                    })).map((function(t) {
                                                        var a = n.find((function(a) {
                                                            return a.appKey === t.appKey
                                                        }));
                                                        return Object.assign(Object.assign({}, t), a)
                                                    })), c = o.reduce((function(t, a) {
                                                        var e = "".concat(a.appKey, "-").concat(a.appName, "-").concat(a.licenseCount);
                                                        return t[e] || (t[e] = []), t[e].push(a), t
                                                    }), {}), i = Object.values(c).flat(), l = B(i, a), t.abrupt("return", l);
                                                case 20:
                                                    return t.prev = 20, t.t0 = t.catch(3), t.abrupt("return", void 0);
                                                case 23:
                                                case "end":
                                                    return t.stop()
                                            }
                                        }), t, null, [
                                            [3, 20]
                                        ])
                                    })));
                                case 10:
                                    r = t.sent, L({
                                        basicProduct: a,
                                        optionProduct: e,
                                        optionPlus: r
                                    }), M(""), t.next = 18;
                                    break;
                                case 15:
                                    t.prev = 15, t.t0 = t.catch(0), L({
                                        basicProduct: [],
                                        optionProduct: [],
                                        optionPlus: void 0
                                    });
                                case 18:
                                    return t.prev = 18, f.a.hide(), t.finish(18);
                                case 21:
                                case "end":
                                    return t.stop()
                            }
                        }), t, null, [
                            [0, 15, 18, 21]
                        ])
                    })))
                }), [I]), Object(r.useEffect)((function() {
                    T || Y(null), p.g.getNcpMember().then((function(t) {
                        var a = t.data;
                        Y(a)
                    })).catch((function() {
                        Y(null)
                    })), p.g.getCustomer().then((function(t) {
                        var a = t.data;
                        k(a.saasJoinDate)
                    }))
                }), [T]), Object(r.useEffect)((function() {
                    var t = "kr" === st && x ? u.DateTime.fromISO(x).toObject() : u.DateTime.fromFormat(R, "yyyy-LL-dd hh:mm:ss").toObject(),
                        a = u.DateTime.local().toObject();
                    if (t.year && a.year) {
                        var e = s.a.range(t.year, a.year + 1).reduce((function(e, r) {
                            return Object.assign(Object.assign({}, e), et({}, r, function(e) {
                                return t.month && a.month ? t.year === a.year ? s.a.range(t.month, a.month + 1) : e === t.year ? s.a.range(t.month, 13) : e === a.year ? s.a.range(1, a.month + 1) : s.a.range(1, 13) : []
                            }(r)))
                        }), {});
                        v(e)
                    }
                }), [x]), n.a.createElement(S.c, {
                    breadcrumbs: [{
                        label: e("gnb.purchase_billing")
                    }]
                }, n.a.createElement(S.b, {
                    className: "upgrade",
                    title: e("lnb.purchase.usage-history"),
                    guide: "kr" === st ? "/purchase-management/usage-history-kr/" : "/bill-history-qm"
                }, n.a.createElement("div", {
                    className: "contents_body"
                }, n.a.createElement("div", {
                    className: "product_box"
                }, ("jp" === st || !T || V) && n.a.createElement(n.a.Fragment, null, n.a.createElement("div", {
                    className: "select_area"
                }, n.a.createElement("div", {
                    className: "lw_selectbox"
                }, n.a.createElement("label", {
                    htmlFor: "selectbox_year",
                    className: "lw_selectbox_label"
                }, e("pay.billinghistory.view.yr", {
                    YYYY: null !== (t = I.year) && void 0 !== t ? t : ""
                })), n.a.createElement("select", {
                    id: "selectbox_year",
                    className: "lw_selectbox_source",
                    onChange: function(t) {
                        var a = Number(t.target.value),
                            e = C[a],
                            r = e.includes(I.month) ? I.month : I.month < e[0] ? e[0] : e[e.length - 1];
                        y((function(t) {
                            return Object.assign(Object.assign({}, t), {
                                year: a,
                                month: r
                            })
                        }))
                    },
                    value: I.year
                }, (Object.keys(C) || []).map((function(t) {
                    return n.a.createElement("option", {
                        key: t,
                        value: t
                    }, e("pay.billinghistory.view.yr", {
                        YYYY: t
                    }))
                })))), n.a.createElement("div", {
                    className: "lw_selectbox"
                }, n.a.createElement("label", {
                    htmlFor: "selectbox_month",
                    className: "lw_selectbox_label"
                }, e("pay.description.opn.mo", {
                    MM: A.a === l.h.en_US ? I ? Object(g.b)(I.month) : "" : null !== (a = I.month) && void 0 !== a ? a : ""
                })), n.a.createElement("select", {
                    id: "selectbox_month",
                    className: "lw_selectbox_source",
                    onChange: function(t) {
                        var a = Number(t.target.value);
                        y((function(t) {
                            return Object.assign(Object.assign({}, t), {
                                month: a
                            })
                        }))
                    },
                    value: I.month
                }, (C[I.year] || []).map((function(t) {
                    return n.a.createElement("option", {
                        key: t,
                        value: t
                    }, e("pay.description.opn.mo", {
                        MM: A.a === l.h.en_US ? Object(g.b)(t) : t
                    }))
                })))), n.a.createElement("div", {
                    className: "lw_selectbox"
                }, n.a.createElement("label", {
                    htmlFor: "selectbox_product",
                    className: "lw_selectbox_label"
                }, P ? N.d[P] : e("common.all.lbl")), n.a.createElement("select", {
                    id: "selectbox_product",
                    className: "lw_selectbox_source",
                    onChange: function(t) {
                        var a = t.target.value;
                        M(a)
                    },
                    value: P
                }, W.map((function(t) {
                    return n.a.createElement("option", {
                        key: t,
                        value: t
                    }, "" === t ? e("common.all.lbl") : N.d[t])
                }))))), Z ? n.a.createElement(o.h, {
                    icon: "data",
                    desc: e("monthlyusage.noproduct")
                }) : n.a.createElement(n.a.Fragment, null, ut.filter((function(t) {
                    return "" === P || t === P
                })).map((function(t) {
                    var a, e = function(a) {
                        return a.productGroupId === t
                    };
                    return n.a.createElement(Q, {
                        key: t,
                        productGroupId: t,
                        basicUsages: w.basicProduct.filter(e),
                        optionsUsages: (null === (a = w.optionProduct) || void 0 === a ? void 0 : a.filter(e)) || []
                    })
                })), n.a.createElement(F, {
                    query: I,
                    data: w.optionPlus
                })))))))
            }
        }
    }
]);
//# sourceMappingURL=1194.14aefbae6a71a4ba921c.js.map