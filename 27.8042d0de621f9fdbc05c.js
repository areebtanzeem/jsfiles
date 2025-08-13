(window.webpackJsonp = window.webpackJsonp || []).push([
    [27], {
        1736: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return i
            })), n.d(t, "d", (function() {
                return l
            })), n.d(t, "b", (function() {
                return s
            })), n.d(t, "c", (function() {
                return d
            }));
            var r, a = n(4),
                o = n(217);

            function c(e) {
                return (c = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function u(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != c(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != c(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == c(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var i = (u(r = {}, a.f.COR_FR, ["purchase.products.collabo.fr.desc1", "purchase.products.collabo.fr.desc2", "purchase.products.collabo.fr.desc3"]), u(r, a.f.COR_LT, ["purchase.products.collabo.bs.desc1", "purchase.products.collabo.bs.desc2", "purchase.products.collabo.bs.desc3"]), u(r, a.f.COR_STD, ["purchase.products.collabo.std.desc1", "purchase.products.collabo.std.desc2", "purchase.products.collabo.std.desc3", "purchase.products.collabo.std.desc4", "purchase.products.collabo.std.driveInclude"]), u(r, a.f.COR_STD_P, ["purchase.products.collabo.stdPlus.desc1", "purchase.products.collabo.stdPlus.desc2", "purchase.products.collabo.stdPlus.desc3", "purchase.products.collabo.stdPlus.desc4", "purchase.products.collabo.stdPlus.desc5", "purchase.products.collabo.stdPlus.desc6", "purchase.products.collabo.stdPlus.driveInclude"]), u(r, a.f.COR_T, []), u(r, a.f.DRV_LT, ["purchase.products.drive.lt.desc1", "purchase.products.drive.lt.desc2", "purchase.products.drive.lt.desc3"]), u(r, a.f.DRV_STD, ["purchase.products.drive.bs.desc1", "purchase.products.drive.bs.desc2", "purchase.products.drive.bs.desc3.preparing"]), u(r, a.f.DRV_STD_P, ["purchase.products.drive.std.desc1", "purchase.products.drive.std.desc2", "purchase.products.drive.std.desc3.preparing", "purchase.products.drive.std.desc4.preparing", "purchase.products.drive.std.desc5.preparing"]), u(r, a.f.DRV_T, []), u(r, a.f.CNT_LT, ["purchase.products.note.lt.desc1", "purchase.products.note.lt.desc2", "purchase.products.note.team.desc3", "purchase.products.note.team.desc4"]), u(r, a.f.CNT_TM, ["purchase.products.note.team.desc1_new", "purchase.products.note.team.desc2_new", "purchase.products.note.team.desc3", "purchase.products.note.team.desc4"]), u(r, a.f.CNT_BZ, ["purchase.products.note.bs.desc1", "purchase.products.note.bs.desc2", "purchase.products.note.team.desc3", "purchase.products.note.team.desc4"]), u(r, a.f.CNT_BZP, ["purchase.products.note.ent.desc1", "purchase.products.note.ent.desc2", "purchase.products.note.team.desc3", "purchase.products.note.team.desc4"]), u(r, a.f.CNT_ENT, []), u(r, a.f.CNT_T, []), u(r, a.f.APP_STD, ["purchase.product.card.approval.desc1", "purchase.product.card.approval.desc2", "purchase.product.card.approval.desc3"]), u(r, a.f.APP_T, []), u(r, a.f.ATT_STD, ["purchase.product.card.attendance.desc1", "purchase.product.card.attendance.desc2"]), u(r, a.f.ATT_T, []), u(r, a.f.PAY_STD, ["purchase.product.card.payroll.desc1", "purchase.product.card.payroll.desc2"]), u(r, a.f.PAY_T, []), u(r, a.f.FIN_STD, ["purchase.product.card.finance.desc1", "purchase.product.card.finance.desc2"]), u(r, a.f.FIN_T, []), u(r, a.f.STG_1T, []), u(r, a.f.STG_5T, []), u(r, a.f.STG_10T, []), u(r, a.f.STG_25T, []), u(r, a.f.STG_50T, []), u(r, a.f.STG_100T, []), u(r, a.f.STG_500T, []), r),
                l = function(e) {
                    return [o.a.approval.productGroupId, o.a.attendance.productGroupId, o.a.payroll.productGroupId, o.a.finance.productGroupId].includes(e)
                },
                s = function(e) {
                    return [a.d.RECORDING_TRANS_SUMMARY_ONCE_CHARGE, a.g.RECORDING_TRANS_SUMMARY_ONCE_CHARGE, a.d.RECORDING_TRANS_SUMMARY_MONTHLY_CHARGE, a.g.RECORDING_TRANS_SUMMARY_MONTHLY_CHARGE, a.d.TRANSITION_TIME_ADD_TYPE1_ONCE, a.g.TRANSITION_TIME_ADD_TYPE1_ONCE, a.d.TRANSITION_TIME_ADD_TYPE1_MONTHLY, a.g.TRANSITION_TIME_ADD_TYPE1_MONTHLY, a.d.TRANSITION_TIME_ADD_TYPE2_ONCE, a.g.TRANSITION_TIME_ADD_TYPE2_ONCE, a.d.TRANSITION_TIME_ADD_TYPE2_MONTHLY, a.g.TRANSITION_TIME_ADD_TYPE2_MONTHLY].includes(e)
                },
                d = function(e) {
                    return [a.d.RECORDING_TRANS_SUMMARY_ONCE_CHARGE, a.g.RECORDING_TRANS_SUMMARY_ONCE_CHARGE, a.d.TRANSITION_TIME_ADD_TYPE1_ONCE, a.g.TRANSITION_TIME_ADD_TYPE1_ONCE, a.d.TRANSITION_TIME_ADD_TYPE2_ONCE, a.g.TRANSITION_TIME_ADD_TYPE2_ONCE].includes(e)
                }
        },
        1747: function(e, t, n) {
            "use strict";
            n.d(t, "h", (function() {
                return l
            })), n.d(t, "e", (function() {
                return s
            })), n.d(t, "b", (function() {
                return d
            })), n.d(t, "c", (function() {
                return p
            })), n.d(t, "d", (function() {
                return m
            })), n.d(t, "g", (function() {
                return f
            })), n.d(t, "a", (function() {
                return b
            })), n.d(t, "f", (function() {
                return E
            })), n.d(t, "j", (function() {
                return y
            })), n.d(t, "i", (function() {
                return v
            }));
            var r = n(10),
                a = n(31),
                o = n(69),
                c = n(44),
                u = n(4),
                i = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function c(e) {
                            try {
                                i(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function u(e) {
                            try {
                                i(r.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, u)
                        }
                        i((r = r.apply(e, t || [])).next())
                    }))
                },
                l = function(e) {
                    return [u.b.coreTrial.productId, u.b.driveTrial.productId, u.b.clovaNoteTrial.productId, u.b.approvalTrial.productId, u.b.attendanceTrial.productId, u.b.payTrial.productId, u.b.financeTrial.productId].includes(e)
                },
                s = function(e) {
                    return !l(e) && ! function(e) {
                        return [u.b.coreFree.productId].includes(e)
                    }(e)
                },
                d = function(e) {
                    return [u.b.coreFree.productId, u.b.coreLite.productId, u.b.coreStandard.productId, u.b.coreStandardPlus.productId, u.b.coreTrial.productId].includes(e)
                },
                p = function(e) {
                    return [u.b.driveLite.productId, u.b.driveStandard.productId, u.b.driveStandardPlus.productId, u.b.driveTrial.productId].includes(e)
                },
                m = function(e) {
                    return [u.g.DRIVE_PLUS_STANDARD, u.g.DRIVE_PLUS_ADVANCED].includes(e)
                },
                f = function(e) {
                    return [u.b.attendanceStandard.productId, u.b.attendanceTrial.productId, u.b.payStandard.productId, u.b.payTrial.productId, u.b.financeStandard.productId, u.b.financeTrial.productId].includes(e)
                },
                b = function(e) {
                    return [u.b.approvalStandard.productId, u.b.approvalTrial.productId].includes(e)
                },
                E = function(e) {
                    return [u.b.storage1T.productId, u.b.storage5T.productId, u.b.storage10T.productId, u.b.storage25T.productId, u.b.storage50T.productId, u.b.storage100T.productId, u.b.storage500T.productId].includes(e)
                };

            function y() {
                var e = this,
                    t = Object(a.h)();
                return function() {
                    return i(e, void 0, void 0, regeneratorRuntime.mark((function e() {
                        var n, a;
                        return regeneratorRuntime.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, o.g.getNcpMember().catch((function() {
                                        return {
                                            data: void 0
                                        }
                                    }));
                                case 2:
                                    if (e.t1 = n = e.sent.data, e.t0 = null === e.t1, e.t0) {
                                        e.next = 6;
                                        break
                                    }
                                    e.t0 = void 0 === n;
                                case 6:
                                    if (!e.t0) {
                                        e.next = 10;
                                        break
                                    }
                                    e.t2 = void 0, e.next = 11;
                                    break;
                                case 10:
                                    e.t2 = n.paidProductPurchasable;
                                case 11:
                                    return e.next = 13, e.t2;
                                case 13:
                                    if (a = e.sent) {
                                        e.next = 17;
                                        break
                                    }
                                    return e.next = 17, Object(c.a)((function(e, n) {
                                        return {
                                            title: r.a.t("purchase.products.paid.payinfo.alert.title"),
                                            confirmLabel: r.a.t("purchase.products.paid.payinfo.alert.btn"),
                                            onConfirm: function() {
                                                return t.push("/billing/payment-management")
                                            },
                                            onCancel: n
                                        }
                                    }));
                                case 17:
                                    return e.abrupt("return", a);
                                case 18:
                                case "end":
                                    return e.stop()
                            }
                        }), e)
                    })))
                }
            }
            var v = function(e) {
                return [u.g.ACV500, u.g.ACV400, u.g.PLG00, u.g.RSV00, u.g.COC00].includes(e)
            }
        },
        1781: function(e, t, n) {
            "use strict";
            n.d(t, "g", (function() {
                return b
            })), n.d(t, "h", (function() {
                return E
            })), n.d(t, "e", (function() {
                return y
            })), n.d(t, "c", (function() {
                return v
            })), n.d(t, "b", (function() {
                return _
            })), n.d(t, "a", (function() {
                return I
            })), n.d(t, "d", (function() {
                return N
            })), n.d(t, "f", (function() {
                return O
            }));
            var r, a, o = n(10),
                c = n(52),
                u = n(6),
                i = n(4),
                l = n(217),
                s = n(1);

            function d(e) {
                return (d = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function p(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != d(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != d(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == d(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function m(e) {
                return function(e) {
                    if (Array.isArray(e)) return f(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return f(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? f(e, t) : void 0
                    }
                }(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function f(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var b = function(e) {
                    return e.sort((function(e, t) {
                        var n, r;
                        return (null !== (n = c.b[e.productGroupId]) && void 0 !== n ? n : -1) - (null !== (r = c.b[t.productGroupId]) && void 0 !== r ? r : 0)
                    })), e
                },
                E = function(e) {
                    return e.sort((function(e, t) {
                        var n, r;
                        return (null !== (n = c.b[e]) && void 0 !== n ? n : -1) - (null !== (r = c.b[t]) && void 0 !== r ? r : 0)
                    })), e
                },
                y = function(e) {
                    switch (e) {
                        case l.a.core.productGroupId:
                            return o.a.t("purchase.product.card.collabo.subtitle");
                        case l.a.drive.productGroupId:
                            return o.a.t("purchase.product.card.drive.subtitle");
                        case l.a.clovaNote.productGroupId:
                            return o.a.t("purchase.product.card.note.subtitle");
                        case l.a.approval.productGroupId:
                            return o.a.t("purchase.product.card.approval.subtitle");
                        case l.a.attendance.productGroupId:
                            return o.a.t("purchase.product.card.attendance.subtitle");
                        case l.a.payroll.productGroupId:
                            return o.a.t("purchase.product.card.payroll.subtitle");
                        case l.a.finance.productGroupId:
                            return o.a.t("purchase.product.card.finance.subtitle");
                        case l.a.storage.productGroupId:
                            return o.a.t("purchase.product.card.sharedstorage.subtitle");
                        case l.a.lineWorks.productGroupId:
                            return o.a.t("gsaas.lw.productIntro");
                        case l.a.aiNote.productGroupId:
                            return o.a.t("gsaas.ainote.productIntro");
                        default:
                            return ""
                    }
                },
                v = function(e, t) {
                    var n = [];
                    switch (e.productGroupId) {
                        case l.a.core.productGroupId:
                            n = [o.a.t("purchase.product.card.collabo.desc1"), o.a.t("purchase.product.card.collabo.desc2"), o.a.t("purchase.product.card.collabo.desc3"), o.a.t("purchase.product.card.collabo.desc4")].concat(m(t ? [o.a.t("purchase.product.card.trial.planOnly", {
                                productName: o.a.t("gsaas.product.collabo")
                            })] : []));
                            break;
                        case l.a.drive.productGroupId:
                            n = [o.a.t("purchase.product.card.drive.desc1"), o.a.t("purchase.product.card.drive.desc2"), o.a.t("purchase.product.card.drive.desc3")].concat(m(t ? [o.a.t("purchase.product.card.trial.planOnly", {
                                productName: o.a.t("gsaas.product.drive")
                            })] : []));
                            break;
                        case l.a.clovaNote.productGroupId:
                            n = [o.a.t("purchase.product.card.note.desc1"), o.a.t("purchase.product.card.note.desc2"), o.a.t("purchase.product.card.note.desc3")];
                            break;
                        case l.a.approval.productGroupId:
                            n = [o.a.t("purchase.product.card.approval.desc1"), o.a.t("purchase.product.card.approval.desc2"), o.a.t("purchase.product.card.approval.desc3")].concat(m(t ? [o.a.t("purchase.product.card.trial.planOption2", {
                                productName: o.a.t("gsaas.product.approval"),
                                optionName1: o.a.t("gsaas.option.pledge"),
                                optionName2: o.a.t("gsaas.option.reservation")
                            })] : []));
                            break;
                        case l.a.attendance.productGroupId:
                            n = [o.a.t("purchase.product.card.attendance.desc1"), o.a.t("purchase.product.card.attendance.desc2")].concat(m(t ? [o.a.t("purchase.product.card.trial.planOnly", {
                                productName: o.a.t("gsaas.product.attendance")
                            })] : []));
                            break;
                        case l.a.payroll.productGroupId:
                            n = [o.a.t("purchase.product.card.payroll.desc1"), o.a.t("purchase.product.card.payroll.desc2")].concat(m(t ? [o.a.t("purchase.product.card.trial.planOnly", {
                                productName: o.a.t("gsaas.product.payroll")
                            })] : []));
                            break;
                        case l.a.finance.productGroupId:
                            n = [o.a.t("purchase.product.card.finance.desc1"), o.a.t("purchase.product.card.finance.desc2")].concat(m(t ? [o.a.t("purchase.product.card.trial.planOption1", {
                                productName: o.a.t("gsaas.product.finance"),
                                optionName: o.a.t("gsaas.option.corpCard")
                            })] : []));
                            break;
                        case l.a.storage.productGroupId:
                            n = [o.a.t("purchase.product.card.sharedstorage.desc1")];
                            break;
                        case l.a.lineWorks.productGroupId:
                            n = [o.a.t("gsaas.lw.feature1"), o.a.t("gsaas.lw.feature2"), o.a.t("gsaas.lw.feature3"), o.a.t("gsaas.lw.feature4"), o.a.t("gsaas.lw.feature5")];
                            break;
                        case l.a.roger.productGroupId:
                            n = [o.a.t("gsaas.roger.feature1"), o.a.t("gsaas.roger.feature2"), o.a.t("gsaas.roger.feature3"), o.a.t("gsaas.roger.feature4"), o.a.t("gsaas.roger.feature5")];
                            break;
                        case l.a.aiNote.productGroupId:
                            n = [o.a.t("gsaas.aitnote.feature1"), o.a.t("gsaas.aitnote.feature2"), o.a.t("gsaas.aitnote.feature3")];
                            break;
                        default:
                            n = []
                    }
                    return n
                },
                _ = (p(r = {}, i.e.CORE, "uico_collabo_small"), p(r, s.c.COR_FR, "uico_collabo_small"), p(r, s.c.COR_LT, "uico_collabo_small"), p(r, s.c.COR_STD, "uico_collabo_small"), p(r, s.c.COR_STD_P, "uico_collabo_small"), p(r, s.c.COR_T, "uico_collabo_small"), p(r, i.e.DRIVE, "uico_drive_small"), p(r, s.c.DRV_LT, "uico_drive_small"), p(r, s.c.DRV_STD, "uico_drive_small"), p(r, s.c.DRV_STD_P, "uico_drive_small"), p(r, s.c.DRV_T, "uico_drive_small"), p(r, i.e.NOTE, "uico_clovanote_small"), p(r, s.c.CNT_LT, "uico_clovanote_small"), p(r, s.c.CNT_TM, "uico_clovanote_small"), p(r, s.c.CNT_BZ, "uico_clovanote_small"), p(r, s.c.CNT_BZP, "uico_clovanote_small"), p(r, s.c.CNT_ENT, "uico_clovanote_small"), p(r, s.c.CNT_T, "uico_clovanote_small"), p(r, i.e.APPROVAL, "uico_approval_small"), p(r, s.c.APP_STD, "uico_approval_small"), p(r, s.c.APP_T, "uico_approval_small"), p(r, i.e.ATTENDANCE, "uico_absenteeism_small"), p(r, s.c.ATT_STD, "uico_absenteeism_small"), p(r, s.c.ATT_T, "uico_absenteeism_small"), p(r, i.e.PAYROLL, "uico_salary_small"), p(r, s.c.PAY_STD, "uico_salary_small"), p(r, s.c.PAY_T, "uico_salary_small"), p(r, i.e.FINANCE, "uico_finance_small"), p(r, s.c.FIN_STD, "uico_finance_small"), p(r, s.c.FIN_T, "uico_finance_small"), p(r, i.e.STORAGE, "uico_extrastorage_small"), p(r, s.c.STG_1T, "uico_extrastorage_small"), p(r, s.c.STG_5T, "uico_extrastorage_small"), p(r, s.c.STG_10T, "uico_extrastorage_small"), p(r, s.c.STG_25T, "uico_extrastorage_small"), p(r, s.c.STG_50T, "uico_extrastorage_small"), p(r, s.c.STG_100T, "uico_extrastorage_small"), p(r, s.c.STG_500T, "uico_extrastorage_small"), p(r, i.e.WORKS, "uico_collabo_small"), p(r, s.c.WORKS_FREE, "uico_collabo_small"), p(r, s.c.WORKS_STANDARD, "uico_collabo_small"), p(r, s.c.WORKS_STANDARD_TRIAL, "uico_collabo_small"), p(r, s.c.WORKS_ADVANCED, "uico_collabo_small"), p(r, s.c.WORKS_ADVANCED_TRIAL, "uico_collabo_small"), p(r, i.e.ROGER, "uico_roger_small"), p(r, s.c.ROGER_FREE, "uico_roger_small"), p(r, s.c.ROGER_STANDARD, "uico_roger_small"), p(r, s.c.ROGER_STANDARD_TRIAL, "uico_roger_small"), p(r, s.c.ROGER_ADVANCED, "uico_roger_small"), p(r, s.c.ROGER_ADVANCED_TRIAL, "uico_roger_small"), p(r, i.e.NOTE_AI, "uico_clovanote_small"), p(r, s.c.AINOTE_FREE, "uico_clovanote_small"), p(r, s.c.AINOTE_SOLO, "uico_clovanote_small"), p(r, s.c.AINOTE_SOLO_TRIAL, "uico_clovanote_small"), p(r, s.c.AINOTE_TEAM, "uico_clovanote_small"), p(r, s.c.AINOTE_TEAM_TRIAL, "uico_clovanote_small"), p(r, s.c.AINOTE_BUSINESS, "uico_clovanote_small"), p(r, s.c.AINOTE_BUSINESS_TRIAL, "uico_clovanote_small"), p(r, s.c.AINOTE_ENTERPRISE, "uico_clovanote_small"), p(r, s.c.AINOTE_ENTERPRISE_TRIAL, "uico_clovanote_small"), p(r, s.a.ACV5, "uico_mail_small"), p(r, s.a.ACV4, "uico_message_small"), p(r, s.a.TXI, "uico_etax_small"), p(r, s.a.PLG, "uico_writtenoath_small"), p(r, s.a.RSV, "uico_reservation_small"), p(r, s.a.COC, "uico_companycard_small"), p(r, s.a.OCE1, "uico_drive_small"), p(r, s.a.OCE2, "uico_drive_small"), p(r, s.a.RECORDING_TRANS_SUMMARY_ONCE_CHARGE, "uico_clovanote_small"), p(r, s.a.RECORDING_TRANS_SUMMARY_MONTHLY_CHARGE, "uico_clovanote_small"), p(r, s.a.MAIL_ARCHIVING, "uico_mail_small"), p(r, s.a.MESSAGE_ARCHIVING, "uico_message_small"), p(r, s.a.DRIVE, "uico_drive_small"), p(r, s.a.CSTALK_S, "uico_cstalk_small"), p(r, s.a.CSTALK_M, "uico_cstalk_small"), p(r, s.a.CSTALK_L, "uico_cstalk_small"), p(r, s.a.SHARED_STORAGE, "uico_extrastorage_small"), p(r, s.a.BUSINESS_CONTACT, "uico_contact_small"), p(r, s.a.TRANSITION_TIME_ADD_TYPE1_ONCE, "uico_clovanote_small"), p(r, s.a.TRANSITION_TIME_ADD_TYPE1_MONTHLY, "uico_clovanote_small"), p(r, s.a.TRANSITION_TIME_ADD_TYPE2_ONCE, "uico_clovanote_small"), p(r, s.a.TRANSITION_TIME_ADD_TYPE2_MONTHLY, "uico_clovanote_small"), r),
                I = (p(a = {}, i.e.CORE, "uico_collabo"), p(a, s.c.COR_FR, "uico_collabo"), p(a, s.c.COR_LT, "uico_collabo"), p(a, s.c.COR_STD, "uico_collabo"), p(a, s.c.COR_STD_P, "uico_collabo"), p(a, s.c.COR_T, "uico_collabo"), p(a, i.e.DRIVE, "uico_drive"), p(a, s.c.DRV_LT, "uico_drive"), p(a, s.c.DRV_STD, "uico_drive"), p(a, s.c.DRV_STD_P, "uico_drive"), p(a, s.c.DRV_T, "uico_drive"), p(a, i.e.NOTE, "uico_clovanote"), p(a, s.c.CNT_LT, "uico_clovanote"), p(a, s.c.CNT_TM, "uico_clovanote"), p(a, s.c.CNT_BZ, "uico_clovanote"), p(a, s.c.CNT_BZP, "uico_clovanote"), p(a, s.c.CNT_ENT, "uico_clovanote"), p(a, s.c.CNT_T, "uico_clovanote"), p(a, i.e.APPROVAL, "uico_approval"), p(a, s.c.APP_STD, "uico_approval"), p(a, s.c.APP_T, "uico_approval"), p(a, i.e.ATTENDANCE, "uico_absenteeism"), p(a, s.c.ATT_STD, "uico_absenteeism"), p(a, s.c.ATT_T, "uico_absenteeism"), p(a, i.e.PAYROLL, "uico_salary"), p(a, s.c.PAY_STD, "uico_salary"), p(a, s.c.PAY_T, "uico_salary"), p(a, i.e.FINANCE, "uico_finance"), p(a, s.c.FIN_STD, "uico_finance"), p(a, s.c.FIN_T, "uico_finance"), p(a, i.e.STORAGE, "uico_extrastorage"), p(a, s.c.STG_1T, "uico_extrastorage"), p(a, s.c.STG_5T, "uico_extrastorage"), p(a, s.c.STG_10T, "uico_extrastorage"), p(a, s.c.STG_25T, "uico_extrastorage"), p(a, s.c.STG_50T, "uico_extrastorage"), p(a, s.c.STG_100T, "uico_extrastorage"), p(a, s.c.STG_500T, "uico_extrastorage"), p(a, i.e.WORKS, "uico_collabo"), p(a, s.c.WORKS_FREE, "uico_collabo"), p(a, s.c.WORKS_STANDARD, "uico_collabo"), p(a, s.c.WORKS_STANDARD_TRIAL, "uico_collabo"), p(a, s.c.WORKS_ADVANCED, "uico_collabo"), p(a, s.c.WORKS_ADVANCED_TRIAL, "uico_collabo"), p(a, i.e.ROGER, "uico_roger"), p(a, s.c.ROGER_FREE, "uico_roger"), p(a, s.c.ROGER_STANDARD, "uico_roger"), p(a, s.c.ROGER_STANDARD_TRIAL, "uico_roger"), p(a, s.c.ROGER_ADVANCED, "uico_roger"), p(a, s.c.ROGER_ADVANCED_TRIAL, "uico_roger"), p(a, i.e.NOTE_AI, "uico_clovanote"), p(a, s.c.AINOTE_FREE, "uico_clovanote"), p(a, s.c.AINOTE_SOLO, "uico_clovanote"), p(a, s.c.AINOTE_SOLO_TRIAL, "uico_clovanote"), p(a, s.c.AINOTE_TEAM, "uico_clovanote"), p(a, s.c.AINOTE_TEAM_TRIAL, "uico_clovanote"), p(a, s.c.AINOTE_BUSINESS, "uico_clovanote"), p(a, s.c.AINOTE_BUSINESS_TRIAL, "uico_clovanote"), p(a, s.c.AINOTE_ENTERPRISE, "uico_clovanote"), p(a, s.c.AINOTE_ENTERPRISE_TRIAL, "uico_clovanote"), p(a, s.a.ACV5, "uico_mail"), p(a, s.a.ACV4, "uico_message"), p(a, s.a.TXI, "uico_etax"), p(a, s.a.PLG, "uico_writtenoath"), p(a, s.a.RSV, "uico_reservation"), p(a, s.a.COC, "uico_companycard"), p(a, s.a.OCE1, "uico_drive"), p(a, s.a.OCE2, "uico_drive"), p(a, s.a.RECORDING_TRANS_SUMMARY_ONCE_CHARGE, "uico_clovanote"), p(a, s.a.RECORDING_TRANS_SUMMARY_MONTHLY_CHARGE, "uico_clovanote"), p(a, s.a.MAIL_ARCHIVING, "ucio_mail"), p(a, s.a.MESSAGE_ARCHIVING, "ucio_message"), p(a, s.a.DRIVE, "ucio_drive"), p(a, s.a.CSTALK_S, "uico_cstalk"), p(a, s.a.CSTALK_M, "uico_cstalk"), p(a, s.a.CSTALK_L, "uico_cstalk"), p(a, s.a.SHARED_STORAGE, "uico_extrastorage"), p(a, s.a.BUSINESS_CONTACT, "uico_contact"), p(a, s.a.TRANSITION_TIME_ADD_TYPE1_ONCE, "uico_clovanote"), p(a, s.a.TRANSITION_TIME_ADD_TYPE1_MONTHLY, "uico_clovanote"), p(a, s.a.TRANSITION_TIME_ADD_TYPE2_ONCE, "uico_clovanote"), p(a, s.a.TRANSITION_TIME_ADD_TYPE2_MONTHLY, "uico_clovanote"), a),
                N = function(e) {
                    if (e === i.e.STORAGE) return "".concat(u.a.BRAND_SITE_URL, "/terms/shared-storage");
                    return "".concat(u.a.PRICING_URL).concat(function() {
                        switch (e) {
                            case i.e.CORE:
                                return "";
                            case i.e.DRIVE:
                                return "works-drive";
                            case i.e.NOTE:
                                return "clovanote";
                            case i.e.APPROVAL:
                                return "works-support/#approval";
                            case i.e.ATTENDANCE:
                                return "works-support/#attendance";
                            case i.e.FINANCE:
                                return "works-support/#payroll";
                            case i.e.PAYROLL:
                                return "works-support/#finance";
                            case i.e.WORKS:
                            case i.e.NOTE_AI:
                            default:
                                return ""
                        }
                    }())
                },
                O = function(e) {
                    switch (e) {
                        case i.e.CORE:
                            return "".concat(u.a.GUIDE_DOCS_URL, "/join-userinfo-coreterms");
                        case i.e.DRIVE:
                            return "".concat(u.a.GUIDE_DOCS_URL, "/join-userinfo-drterms");
                        case i.e.NOTE:
                            return "".concat(u.a.GUIDE_DOCS_URL, "/join-clova-terms");
                        case i.e.APPROVAL:
                        case i.e.ATTENDANCE:
                        case i.e.FINANCE:
                        case i.e.PAYROLL:
                            return "".concat(u.a.GUIDE_DOCS_URL, "/join-userinfo-sptterms");
                        case i.e.STORAGE:
                            return "".concat(u.a.GUIDE_DOCS_URL, "/adm-blupgrade-storage-terms");
                        default:
                            return ""
                    }
                }
        },
        1782: function(e, t, n) {
            "use strict";
            n.d(t, "b", (function() {
                return m
            }));
            var r = n(0),
                a = n.n(r),
                o = n(140),
                c = n(69),
                u = n(175),
                i = n(4);

            function l(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, c, u = [],
                            i = !0,
                            l = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = o.call(n)).done) && (u.push(r.value), u.length !== t); i = !0);
                        } catch (e) {
                            l = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (l) throw a
                            }
                        }
                        return u
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return s(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? s(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function s(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var d = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function c(e) {
                            try {
                                i(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function u(e) {
                            try {
                                i(r.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, u)
                        }
                        i((r = r.apply(e, t || [])).next())
                    }))
                },
                p = Object(r.createContext)(null),
                m = function() {
                    return Object(r.useContext)(p)
                },
                f = o.DateTime.local().setZone("UTC+9").plus({
                    days: 1
                }).toFormat("yyyy.MM.dd");
            t.a = function(e) {
                var t = e.children,
                    n = l(Object(r.useState)(1), 2),
                    o = n[0],
                    s = n[1],
                    m = l(Object(r.useState)([]), 2),
                    b = m[0],
                    E = m[1],
                    y = l(Object(r.useState)([]), 2),
                    v = y[0],
                    _ = y[1],
                    I = l(Object(r.useState)([]), 2),
                    N = I[0],
                    O = I[1],
                    h = l(Object(r.useState)([]), 2),
                    g = h[0],
                    T = h[1],
                    C = l(Object(r.useState)([]), 2),
                    A = C[0],
                    R = C[1],
                    S = l(Object(r.useState)([]), 2),
                    P = S[0],
                    D = S[1],
                    w = l(Object(r.useState)([]), 2),
                    x = w[0],
                    j = w[1],
                    M = l(Object(r.useState)([]), 2),
                    k = M[0],
                    L = M[1],
                    G = l(Object(r.useState)([]), 2),
                    F = G[0],
                    Y = G[1],
                    U = l(Object(r.useState)("IMMEDIATELY"), 2),
                    V = U[0],
                    H = U[1],
                    K = l(Object(r.useState)(f), 2),
                    B = K[0],
                    W = K[1],
                    $ = l(Object(r.useState)("YEARLY"), 2),
                    q = $[0],
                    Z = $[1],
                    X = l(Object(r.useState)(!1), 2),
                    J = X[0],
                    z = X[1];

                function Q() {
                    return d(this, void 0, void 0, regeneratorRuntime.mark((function e() {
                        var t, n, r = this;
                        return regeneratorRuntime.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.prev = 0, z(!0), _([]), O([]), T([]), R([]), D([]), u.a.show(), e.next = 10, c.g.getProductGroups();
                                case 10:
                                    return t = e.sent.filter((function(e) {
                                        return e.productGroupId !== i.e.WHALESPACE
                                    })), E(t), t.forEach((function(e) {
                                        return d(r, void 0, void 0, regeneratorRuntime.mark((function t() {
                                            var n, r, a;
                                            return regeneratorRuntime.wrap((function(t) {
                                                for (;;) switch (t.prev = t.next) {
                                                    case 0:
                                                        return t.next = 2, c.g.getProductList(e.productGroupId);
                                                    case 2:
                                                        return n = t.sent.data.products, _((function(e) {
                                                            return e.concat(n)
                                                        })), t.next = 6, c.g.getOptionProductDetails(e.productGroupId);
                                                    case 6:
                                                        return r = t.sent, T((function(e) {
                                                            return e.concat(r)
                                                        })), t.next = 10, c.g.getOptionProductOrders(e.productGroupId);
                                                    case 10:
                                                        a = t.sent.optionProductOrders, D((function(e) {
                                                            return e.concat(a)
                                                        }));
                                                    case 12:
                                                    case "end":
                                                        return t.stop()
                                                }
                                            }), t)
                                        })))
                                    })), e.next = 15, c.g.getSubscriptions();
                                case 15:
                                    n = e.sent.data.subscriptions.filter((function(e) {
                                        return ![i.f.WLS_STD, i.f.WLS_T].includes(e.productId)
                                    })), j(n), n.forEach((function(e) {
                                        return d(r, void 0, void 0, regeneratorRuntime.mark((function t() {
                                            var n, r, a;
                                            return regeneratorRuntime.wrap((function(t) {
                                                for (;;) switch (t.prev = t.next) {
                                                    case 0:
                                                        return t.next = 2, c.g.getOptionProducts(e.subscriptionId);
                                                    case 2:
                                                        return r = t.sent, O((function(e) {
                                                            return e.concat(r)
                                                        })), t.next = 6, c.g.getSubscriptionOrder(e.subscriptionId).catch((function() {}));
                                                    case 6:
                                                        if (t.t1 = n = t.sent, t.t0 = null === t.t1, t.t0) {
                                                            t.next = 10;
                                                            break
                                                        }
                                                        t.t0 = void 0 === n;
                                                    case 10:
                                                        if (!t.t0) {
                                                            t.next = 14;
                                                            break
                                                        }
                                                        t.t2 = void 0, t.next = 15;
                                                        break;
                                                    case 14:
                                                        t.t2 = n.data;
                                                    case 15:
                                                        (a = t.t2) && R((function(e) {
                                                            return e.concat(a)
                                                        }));
                                                    case 17:
                                                    case "end":
                                                        return t.stop()
                                                }
                                            }), t)
                                        })))
                                    }));
                                case 18:
                                    return e.prev = 18, z(!1), u.a.hide(), e.finish(18);
                                case 22:
                                case "end":
                                    return e.stop()
                            }
                        }), e, null, [
                            [0, , 18, 22]
                        ])
                    })))
                }
                var ee = function() {
                    L([]), Y([]), Z("YEARLY")
                };
                Object(r.useEffect)((function() {
                    Q()
                }), []);
                var te = Object(r.useMemo)((function() {
                    return {
                        step: o,
                        productGroups: b,
                        products: v,
                        optionProducts: N,
                        optionProductDetails: g,
                        subscriptionOrders: A,
                        optionProductOrders: P,
                        subscriptions: x,
                        selectedBasicProduct: k,
                        setSelectedBasicProduct: L,
                        selectedOptionProduct: F,
                        setSelectedOptionProduct: Y,
                        reservationType: V,
                        setReservationType: H,
                        applyDate: B,
                        setApplyDate: W,
                        planPeriod: q,
                        setPlanPeriod: Z,
                        moveStep: function(e) {
                            var t = e;
                            e < 0 && (t = 0), e > 3 && (t = 3), s(t), (0 === t || 2 === o && 3 === e) && ee()
                        },
                        reloadData: function() {
                            Q()
                        },
                        resetSelection: ee,
                        isFetching: J
                    }
                }), [o, b, v, N, g, A, P, x, k, F, V, B, q, J]);
                return a.a.createElement(p.Provider, {
                    value: te
                }, t)
            }
        },
        1995: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return I
            })), n.d(t, "b", (function() {
                return N
            }));
            var r = n(0),
                a = n.n(r),
                o = n(139),
                c = n(1692),
                u = n(46),
                i = n(69),
                l = n(44),
                s = n(6),
                d = n(15),
                p = n(175),
                m = n(84),
                f = n(4),
                b = n(2296),
                E = n(2274);

            function y(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, c, u = [],
                            i = !0,
                            l = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = o.call(n)).done) && (u.push(r.value), u.length !== t); i = !0);
                        } catch (e) {
                            l = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (l) throw a
                            }
                        }
                        return u
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return v(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? v(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function v(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var _ = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function c(e) {
                            try {
                                i(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function u(e) {
                            try {
                                i(r.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, u)
                        }
                        i((r = r.apply(e, t || [])).next())
                    }))
                },
                I = Object(r.createContext)({
                    checkDomainStatus: function() {
                        return !1
                    },
                    checkSuspendedOverDue: function() {
                        return Promise.resolve(!1)
                    },
                    openTermsAgreeLayer: function() {}
                }),
                N = function(e) {
                    var t = e.children,
                        n = Object(o.a)().t,
                        v = Object(m.b)(),
                        N = Object(d.e)().data,
                        O = N.isDomainUse,
                        h = N.domainStatusCode,
                        g = y(Object(r.useState)(!0), 2),
                        T = g[0],
                        C = g[1],
                        A = y(Object(r.useState)(), 2),
                        R = A[0],
                        S = A[1],
                        P = Object(r.useCallback)((function() {
                            return !!O || (u.h.checkIsDomainChanging().then((function(e) {
                                e ? Object(l.a)((function(e, t) {
                                    return {
                                        title: n("domainSetting.alert.inProgress.title"),
                                        description: n("domainSetting.alert.inProgress.desc.wait"),
                                        onConfirm: t
                                    }
                                })) : C(!0)
                            })), !1)
                        }), [O, n]),
                        D = Object(r.useCallback)((function() {
                            return _(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.next = 2, i.g.getCustomer();
                                        case 2:
                                            if ("SUSPENDED_OVERDUE" !== e.sent.data.status) {
                                                e.next = 6;
                                                break
                                            }
                                            return Object(l.a)((function(e) {
                                                return {
                                                    title: n("purchase.product.overdue.alert.title"),
                                                    description: a.a.createElement(c.a, {
                                                        i18nKey: "purchase.product.overdue.alert.desc"
                                                    }),
                                                    onConfirm: function() {
                                                        v.open("".concat(s.a.NCP_CLOUD_URL, "/mypage/status/usage")), e(!1)
                                                    },
                                                    confirmLabel: n("usagestatus.common.btn.overdue"),
                                                    onCancel: e
                                                }
                                            })), e.abrupt("return", !1);
                                        case 6:
                                            return e.abrupt("return", !0);
                                        case 7:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        }), [v, n]),
                        w = function() {
                            return _(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var t, n, r, a, o;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.prev = 0, p.a.show(), e.t0 = Promise, e.next = 5, i.g.getSubscriptions();
                                        case 5:
                                            return e.t1 = e.sent.data.subscriptions.filter((function(e) {
                                                return ![f.f.WLS_STD, f.f.WLS_T].includes(e.productId)
                                            })), e.t2 = u.h.getPartnerRelation(), e.t3 = [e.t1, e.t2], e.next = 10, e.t0.all.call(e.t0, e.t3);
                                        case 10:
                                            return t = e.sent, n = y(t, 2), r = n[0], a = n[1].data, e.next = 16, Promise.all(r.map((function(e) {
                                                return i.g.getOptionProducts(e.subscriptionId)
                                            })));
                                        case 16:
                                            o = e.sent.reduce((function(e, t) {
                                                return e.concat(t)
                                            }), []), S({
                                                companyName: a.partner.companyName,
                                                subscriptions: r,
                                                optionProducts: o
                                            });
                                        case 18:
                                            return e.prev = 18, p.a.hide(), e.finish(18);
                                        case 21:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e, null, [
                                    [0, , 18, 21]
                                ])
                            })))
                        },
                        x = Object(r.useMemo)((function() {
                            return {
                                checkDomainStatus: P,
                                checkSuspendedOverDue: D,
                                openTermsAgreeLayer: w
                            }
                        }), [P, D]);
                    return a.a.createElement(I.Provider, {
                        value: x
                    }, t, !O && T && a.a.createElement(b.a, {
                        status: h,
                        onClose: function() {
                            return C(!1)
                        },
                        onNeedReloadDomains: function() {
                            return window.location.reload()
                        }
                    }), R && a.a.createElement(E.a, {
                        termsData: R,
                        onClose: function() {
                            return S(void 0)
                        }
                    }))
                }
        },
        2101: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return l
            })), n.d(t, "b", (function() {
                return s
            }));
            var r, a = n(0),
                o = n.n(a),
                c = (n(140), n(1692)),
                u = (n(176), n(6));
            n(32);
            ! function(e) {
                e.UPGRADING = "UPGRADING", e.DOMAIN_OWNERSHIP = "DOMAIN_OWNERSHIP", e.RECOVERY = "RECOVERY", e.UNKNOWN = "UNKNOWN"
            }(r || (r = {}));
            u.a.REGION;
            var i = 1073741824,
                l = 1024 * i,
                s = function(e) {
                    if (!e) return o.a.createElement(c.a, {
                        i18nKey: "purchase.products.sharedStorage.usageGB",
                        values: {
                            n: 0
                        },
                        components: [o.a.createElement("em", null)]
                    });
                    if (e >= l) {
                        var t = (e / l).toFixed(1);
                        return o.a.createElement(c.a, {
                            i18nKey: "purchase.products.sharedStorage.usage",
                            values: {
                                n: "0" === t.charAt(t.length - 1) ? t.split(".")[0] : t
                            },
                            components: [o.a.createElement("em", null)]
                        })
                    }
                    if (e >= i) {
                        var n = (e / i).toFixed(1);
                        return o.a.createElement(c.a, {
                            i18nKey: "purchase.products.sharedStorage.usageGB",
                            values: {
                                n: "0" === n.charAt(n.length - 1) ? n.split(".")[0] : n
                            },
                            components: [o.a.createElement("em", null)]
                        })
                    }
                    return o.a.createElement(c.a, {
                        i18nKey: "purchase.products.sharedStorage.usageGB",
                        values: {
                            n: 0
                        },
                        components: [o.a.createElement("em", null)]
                    })
                }
        },
        2275: function(e, t, n) {
            "use strict";
            var r = n(0),
                a = n.n(r),
                o = n(214),
                c = n(21),
                u = n.n(c),
                i = n(10),
                l = n(31),
                s = n(37),
                d = n(1995),
                p = n(1747),
                m = n(1781),
                f = n(1782),
                b = n(1707);

            function E(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, c, u = [],
                            i = !0,
                            l = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = o.call(n)).done) && (u.push(r.value), u.length !== t); i = !0);
                        } catch (e) {
                            l = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (l) throw a
                            }
                        }
                        return u
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return y(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? y(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function y(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var v = function(e, t, n, r) {
                return new(n || (n = Promise))((function(a, o) {
                    function c(e) {
                        try {
                            i(r.next(e))
                        } catch (e) {
                            o(e)
                        }
                    }

                    function u(e) {
                        try {
                            i(r.throw(e))
                        } catch (e) {
                            o(e)
                        }
                    }

                    function i(e) {
                        var t;
                        e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                            e(t)
                        }))).then(c, u)
                    }
                    i((r = r.apply(e, t || [])).next())
                }))
            };
            t.a = function(e) {
                var t = e.data,
                    n = Object(l.h)(),
                    c = 33.3 * (t.length <= 3 ? 0 : t.length - 3),
                    y = E(Object(r.useState)(0), 2),
                    _ = y[0],
                    I = y[1],
                    N = Object(f.b)(),
                    O = Object(r.useContext)(d.a),
                    h = O.checkSuspendedOverDue,
                    g = O.checkDomainStatus,
                    T = Object(p.j)();
                return a.a.createElement("div", {
                    className: "option_product_recommend"
                }, a.a.createElement("div", {
                    className: "card_cover",
                    style: {
                        transform: "translateX(".concat(-_, "%)")
                    }
                }, t.map((function(e) {
                    return a.a.createElement("div", {
                        className: "product_card"
                    }, a.a.createElement("div", {
                        className: "inner_cover"
                    }, a.a.createElement("div", {
                        className: "title_cover"
                    }, a.a.createElement(o.b, {
                        className: u()("title", m.b[e]),
                        onClick: Object(s.a)((function() {
                            return v(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                var r;
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            return t.next = 2, h();
                                        case 2:
                                            if (t.t0 = t.sent, !t.t0) {
                                                t.next = 5;
                                                break
                                            }
                                            t.t0 = g();
                                        case 5:
                                            if (!t.t0) {
                                                t.next = 10;
                                                break
                                            }
                                            return t.next = 8, T();
                                        case 8:
                                            t.sent && (n.replace({
                                                pathname: "/billing/apply-product/".concat(e),
                                                state: {
                                                    productGroupId: e
                                                }
                                            }), null === (r = null == N ? void 0 : N.moveStep) || void 0 === r || r.call(N, 1));
                                        case 10:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })))
                        }))
                    }, b.d[e])), a.a.createElement("p", {
                        className: "description"
                    }, Object(m.e)(e))))
                }))), t.length > 3 && a.a.createElement("div", {
                    className: "card_navigation"
                }, a.a.createElement("button", {
                    type: "button",
                    className: u()("btn_prev_nav", {
                        disabled: _ <= 0
                    }),
                    onClick: function() {
                        _ > 0 && I((function(e) {
                            return e - 33.3
                        }))
                    }
                }, a.a.createElement("i", {
                    className: "blind"
                }, i.a.t("common.prev"))), a.a.createElement("button", {
                    type: "button",
                    className: u()("btn_next_nav", {
                        disabled: _ >= c
                    }),
                    onClick: function() {
                        _ < c && I((function(e) {
                            return e + 33.3
                        }))
                    }
                }, a.a.createElement("i", {
                    className: "blind"
                }, i.a.t("common.next")))))
            }
        },
        2276: function(e, t, n) {
            "use strict";
            var r = n(0),
                a = n.n(r),
                o = n(214),
                c = n(140),
                u = n(139),
                i = n(1692),
                l = n(215),
                s = n(1694),
                d = n(15),
                p = n(1704),
                m = n(1707);
            t.a = function(e) {
                var t = e.onClose,
                    n = e.data,
                    r = Object(u.a)().t,
                    f = c.DateTime.now().toFormat("yyyy.MM.dd"),
                    b = Object(d.e)().data.region;
                return a.a.createElement(s.a, null, a.a.createElement(l.a, {
                    className: "ly_common ly_product_plan"
                }, a.a.createElement("h3", {
                    className: "tit"
                }, r("usagestatus.product.penalty.title")), a.a.createElement("div", {
                    className: "scroller"
                }, a.a.createElement("p", {
                    className: "desc"
                }, a.a.createElement(i.a, {
                    i18nKey: "usagestatus.product.penalty.desc",
                    values: {
                        today: f
                    }
                })), a.a.createElement("div", {
                    className: "summary_box"
                }, a.a.createElement("dl", null, a.a.createElement("dt", {
                    className: "title"
                }, r("pay.description.maxuser.lbl.plan")), a.a.createElement("dd", {
                    className: "value"
                }, a.a.createElement("span", {
                    className: "text_cover"
                }, a.a.createElement("strong", null, m.d[n.productGroupId]))), "kr" === b && a.a.createElement(a.a.Fragment, null, a.a.createElement("dt", {
                    className: "title"
                }, r("usagestatus.product.penalty.discount")), a.a.createElement("dd", {
                    className: "value"
                }, a.a.createElement("span", {
                    className: "text_cover"
                }, 0 === n.discountAmount ? "-" : "".concat(n.currencyCode, " ").concat(Object(p.a)(n.discountAmount)))), a.a.createElement("dt", {
                    className: "title"
                }, r("usagestatus.product.penalty.cancellation")), a.a.createElement("dd", {
                    className: "value"
                }, a.a.createElement("span", {
                    className: "text_cover"
                }, 0 === n.penaltyAmount ? "-" : "".concat(n.currencyCode, " ").concat(Object(p.a)(n.penaltyAmount))))), a.a.createElement("dt", {
                    className: "title"
                }, r("kr" === b ? "usagestatus.product.penalty.total" : "billing_penalty")), a.a.createElement("dd", {
                    className: "value"
                }, a.a.createElement("span", {
                    className: "text_cover"
                }, a.a.createElement("strong", {
                    className: "point_blue"
                }, n.discountAmount + n.penaltyAmount === 0 ? "-" : "".concat(n.currencyCode, " ").concat(Object(p.a)(n.discountAmount + n.penaltyAmount))))))), a.a.createElement("ul", {
                    className: "lw_note_list"
                }, "kr" === b ? a.a.createElement(a.a.Fragment, null, a.a.createElement("li", null, r("usagestatus.product.penalty.exemption")), a.a.createElement("li", null, r("usagestatus.product.penalty.discount.desc")), a.a.createElement("li", null, r("usagestatus.product.penalty.cancellation.desc"))) : a.a.createElement("li", null, r("usagestatus.product.penalty.desc2")))), a.a.createElement("div", {
                    className: "btn_box"
                }, a.a.createElement(o.d, {
                    label: r("common.confirm"),
                    onClick: t,
                    type: "contained"
                })), a.a.createElement("button", {
                    type: "button",
                    className: "btn_close",
                    onClick: t
                }, r("common.close"))))
            }
        },
        2280: function(e, t, n) {
            "use strict";
            var r = n(0),
                a = n.n(r),
                o = n(214),
                c = n(139),
                u = n(1692),
                i = n(31),
                l = n(69),
                s = n(52),
                d = n(6),
                p = n(84),
                m = n(4),
                f = n(37),
                b = n(78),
                E = n(1995),
                y = n(215),
                v = n(1694),
                _ = n(1752),
                I = n(44),
                N = n(175),
                O = n(1736),
                h = n(1707),
                g = n(1747),
                T = n(10),
                C = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function c(e) {
                            try {
                                i(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function u(e) {
                            try {
                                i(r.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, u)
                        }
                        i((r = r.apply(e, t || [])).next())
                    }))
                },
                A = function(e, t) {
                    return C(void 0, void 0, void 0, regeneratorRuntime.mark((function n() {
                        var r;
                        return regeneratorRuntime.wrap((function(n) {
                            for (;;) switch (n.prev = n.next) {
                                case 0:
                                    if (r = function(e) {
                                            var t = e.productId,
                                                n = e.status;
                                            return Object(g.g)(t) && [l.f.ACTIVE, l.f.SUSPENDED_TRIALEND].includes(n)
                                        }, !Object(g.a)(t) || !e.some(r)) {
                                        n.next = 4;
                                        break
                                    }
                                    return n.next = 4, Object(I.c)((function(n, a) {
                                        return {
                                            type: "alert",
                                            title: T.a.t("usagestatus.product.cancellation.layer.fail.title", {
                                                productName: h.d[t]
                                            }),
                                            description: T.a.t("usagestatus.product.cancellation.layer.fail.desc.support", {
                                                productName: e.filter(r).map((function(e) {
                                                    return h.d[e.productId]
                                                })).join(", ")
                                            }),
                                            onConfirm: a
                                        }
                                    }));
                                case 4:
                                case "end":
                                    return n.stop()
                            }
                        }), n)
                    })))
                },
                R = function(e, t) {
                    return C(void 0, void 0, void 0, regeneratorRuntime.mark((function n() {
                        var r, o, c;
                        return regeneratorRuntime.wrap((function(n) {
                            for (;;) switch (n.prev = n.next) {
                                case 0:
                                    return r = e ? h.d[e.productId] : "", o = null == t ? void 0 : t.map((function(e) {
                                        var t = e.subOptionId;
                                        return h.a[t]
                                    })).join(", "), n.next = 4, l.g.getSubscriptions([l.f.ACTIVE]);
                                case 4:
                                    return c = n.sent.data.subscriptions.filter((function(e) {
                                        return ![m.f.WLS_STD, m.f.WLS_T].includes(e.productId)
                                    })), n.next = 7, Object(I.c)((function(t) {
                                        return {
                                            type: "confirm",
                                            title: a.a.createElement(u.a, {
                                                i18nKey: "usagestatus.product.cancellation.layer.done.title2"
                                            }),
                                            description: a.a.createElement(a.a.Fragment, null, a.a.createElement(u.a, {
                                                i18nKey: "usagestatus.product.cancellation.layer.done.desc2",
                                                values: {
                                                    productName: r ? "".concat(r, ", ").concat(o) : o
                                                }
                                            }), a.a.createElement("br", null), e && (0 === c.length || 1 === c.length && c.some((function(e) {
                                                var t = e.productId;
                                                return Object(m.l)(t)
                                            }))) && a.a.createElement(u.a, {
                                                i18nKey: "usagestatus.product.cancellation.layer.done.desc3"
                                            })),
                                            onConfirm: t
                                        }
                                    }));
                                case 7:
                                case "end":
                                    return n.stop()
                            }
                        }), n)
                    })))
                };

            function S(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, c, u = [],
                            i = !0,
                            l = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = o.call(n)).done) && (u.push(r.value), u.length !== t); i = !0);
                        } catch (e) {
                            l = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (l) throw a
                            }
                        }
                        return u
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return P(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? P(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function P(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var D = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function c(e) {
                            try {
                                i(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function u(e) {
                            try {
                                i(r.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, u)
                        }
                        i((r = r.apply(e, t || [])).next())
                    }))
                },
                w = d.a.GUIDE_DOCS_URL,
                x = function(e) {
                    var t = e.data,
                        n = e.onClose,
                        i = Object(c.a)().t,
                        s = t.subscription,
                        d = t.optionProducts,
                        E = S(Object(r.useState)(!1), 2),
                        T = E[0],
                        C = E[1],
                        A = Object(p.b)();
                    return a.a.createElement(v.a, null, a.a.createElement(y.a, {
                        className: "ly_common ly_product_plan"
                    }, a.a.createElement("h3", {
                        className: "tit"
                    }, i("usagestatus.product.cancellation.layer.confirm.title")), a.a.createElement("div", {
                        className: "scroller"
                    }, a.a.createElement("div", {
                        className: "summary_box"
                    }, a.a.createElement("dl", null, a.a.createElement("dt", {
                        className: "title"
                    }, i("usagestatus.product.cancellation.layer.confirm.products")), a.a.createElement("dd", {
                        className: "value"
                    }, a.a.createElement("strong", null, s && h.d[s.productId], s && !Object(O.d)(Object(b.a)(s.productId)) && " ".concat(h.b[s.productId]), s && d && d.filter((function(e) {
                        var t = e.optionProductId;
                        return m.d.RECORDING_TRANS_SUMMARY_ONCE_CHARGE !== t
                    })).length > 0 && ", ", d && d.filter((function(e) {
                        var t = e.optionProductId;
                        return m.d.RECORDING_TRANS_SUMMARY_ONCE_CHARGE !== t
                    })).length > 0 && "".concat(d.map((function(e) {
                        return h.a[e.subOptionId]
                    })).join(", ")))))), s && (Object(g.b)(s.productId) || Object(g.a)(s.productId) || Object(g.c)(s.productId)) && a.a.createElement("p", {
                        className: "desc"
                    }, i("usagestatus.product.cancellation.layer.confirm.desc.stg", {
                        productName: h.d[s.productId]
                    })), a.a.createElement("p", {
                        className: "desc"
                    }, i("usagestatus.product.cancellation.layer.confirm.desc.memberLimit")), a.a.createElement("p", {
                        className: "desc"
                    }, a.a.createElement(u.a, {
                        i18nKey: "usagestatus.product.cancellation.layer.confirm.desc.dataReset",
                        components: [a.a.createElement(o.b, {
                            className: "link",
                            onClick: Object(f.a)((function() {
                                A.open("".concat(w, "/adm-blstatus-unsub-hc"))
                            }))
                        })]
                    })), a.a.createElement(o.e, {
                        label: i("usagestatus.product.agree"),
                        checked: T,
                        onChange: function(e) {
                            return C(e.target.checked)
                        }
                    })), a.a.createElement("div", {
                        className: "btn_box"
                    }, a.a.createElement(o.d, {
                        label: i("common.cancel"),
                        onClick: function() {
                            return n()
                        }
                    }), a.a.createElement(o.d, {
                        label: i("usagestatus.product.btn.cancellation"),
                        type: "outlined",
                        color: "red-border",
                        onClick: function() {
                            return D(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var t;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.prev = 0, N.a.show(), t = [], d && d.length > 0 && d.forEach((function(e) {
                                                t.push((function() {
                                                    return l.g.deleteOptionProducts(e.subscriptionId, e.optionProductId)
                                                }))
                                            })), s && t.push((function() {
                                                return l.g.deleteSubscriptions(s.subscriptionId)
                                            })), e.next = 7, _.a.serial(t);
                                        case 7:
                                            return e.next = 9, R(s, d);
                                        case 9:
                                            return e.next = 11, n(!0);
                                        case 11:
                                            e.next = 17;
                                            break;
                                        case 13:
                                            return e.prev = 13, e.t0 = e.catch(0), e.next = 17, Object(I.a)((function(e, t) {
                                                return {
                                                    title: i("common.exception.tit"),
                                                    description: i("common.exception.desc"),
                                                    onConfirm: function() {
                                                        n(), t()
                                                    }
                                                }
                                            }));
                                        case 17:
                                            return e.prev = 17, N.a.hide(), e.finish(17);
                                        case 20:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e, null, [
                                    [0, 13, 17, 20]
                                ])
                            })))
                        },
                        onKeyPress: function(e) {
                            e.preventDefault()
                        },
                        disabled: !T
                    })), a.a.createElement("button", {
                        type: "button",
                        className: "btn_close",
                        onClick: function() {
                            return n()
                        }
                    }, i("common.close"))))
                },
                j = n(21),
                M = n.n(j),
                k = n(140),
                L = n(1781),
                G = n(20),
                F = n(2276);

            function Y(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, c, u = [],
                            i = !0,
                            l = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = o.call(n)).done) && (u.push(r.value), u.length !== t); i = !0);
                        } catch (e) {
                            l = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (l) throw a
                            }
                        }
                        return u
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return U(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? U(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function U(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var V = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function c(e) {
                            try {
                                i(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function u(e) {
                            try {
                                i(r.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, u)
                        }
                        i((r = r.apply(e, t || [])).next())
                    }))
                },
                H = function(e) {
                    var t = e.data,
                        n = e.onDelete,
                        u = e.onClose,
                        i = t.subscriptions,
                        s = t.subscription,
                        d = t.optionProducts,
                        p = Object(c.a)().t,
                        E = Y(Object(r.useState)(), 2),
                        y = E[0],
                        v = E[1],
                        _ = Y(Object(r.useState)([]), 2),
                        N = _[0],
                        O = _[1],
                        T = Y(Object(r.useState)(null), 2),
                        C = T[0],
                        R = T[1];
                    if (Object(r.useEffect)((function() {
                            O(y && d ? null == d ? void 0 : d.map((function(e) {
                                return e.optionProductId
                            })) : [])
                        }), [y, d]), !s) return null;
                    var S = new m.b(null == s ? void 0 : s.productId);
                    return a.a.createElement("div", {
                        className: "options"
                    }, a.a.createElement("dl", {
                        className: "option_item"
                    }, a.a.createElement("dt", {
                        className: "option_name"
                    }, p("usagestatus.product.renewal.plan")), a.a.createElement("dd", null, a.a.createElement("div", {
                        className: "prod_name"
                    }, a.a.createElement(o.e, {
                        label: h.b[S.productId],
                        checked: (null == y ? void 0 : y.productId) === S.productId,
                        onChange: function(e) {
                            var t = e.target.checked;
                            v(t ? s : void 0)
                        }
                    })), a.a.createElement("div", {
                        className: "info"
                    }, a.a.createElement("span", {
                        className: "text_cover"
                    }, "".concat(k.DateTime.fromFormat(s.planStartDate, "yyyy-MM-dd").toFormat("yyyy.MM.dd"), " ~ ").concat((null == s ? void 0 : s.planEndDate) ? k.DateTime.fromFormat(s.planEndDate, "yyyy-MM-dd").toFormat("yyyy.MM.dd") : "")), s.productId !== m.f.COR_FR && a.a.createElement("span", {
                        className: "text_cover"
                    }, "MONTHLY" === s.plan ? p("monthly.table.contract.monthly") : p("monthly.table.contract.annual")))), d && d.filter((function(e) {
                        var t = e.optionProductId;
                        return m.d.RECORDING_TRANS_SUMMARY_ONCE_CHARGE !== t
                    })).length > 0 && a.a.createElement(a.a.Fragment, null, a.a.createElement("dt", {
                        className: "option_name"
                    }, p("usagestatus.product.renewal.option")), d.filter((function(e) {
                        var t = e.optionProductId;
                        return m.d.RECORDING_TRANS_SUMMARY_ONCE_CHARGE !== t
                    })).map((function(e) {
                        return a.a.createElement("dd", {
                            key: e.subOptionId
                        }, a.a.createElement("div", {
                            className: "prod_name"
                        }, a.a.createElement(o.e, {
                            label: h.a[e.subOptionId],
                            checked: N.includes(e.optionProductId),
                            onChange: function(t) {
                                var n = t.target.checked;
                                O((function(t) {
                                    return n && !t.includes(e.optionProductId) ? t.concat(e.optionProductId) : !n && t.includes(e.optionProductId) ? t.filter((function(t) {
                                        return t !== e.optionProductId
                                    })) : t
                                }))
                            },
                            disabled: void 0 !== y
                        })), a.a.createElement("div", {
                            className: "info"
                        }, a.a.createElement("span", {
                            className: "text_cover"
                        }, "".concat(e.planStartDate && k.DateTime.fromFormat(e.planStartDate, "yyyy-MM-dd").toFormat("yyyy.MM.dd"), " ~ ").concat(e.planEndDate && k.DateTime.fromFormat(e.planEndDate, "yyyy-MM-dd").toFormat("yyyy.MM.dd")))))
                    })))), a.a.createElement("ul", {
                        className: "lw_note_list"
                    }, a.a.createElement("li", null, p("usagestatus.product.desc.penalty"), "ANNUAL" === s.plan && a.a.createElement(a.a.Fragment, null, " ", a.a.createElement(o.b, {
                        className: "link",
                        onClick: Object(f.a)((function() {
                            return V(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var t;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.next = 2, l.g.getPenalty(s.subscriptionId);
                                        case 2:
                                            t = e.sent, R(t);
                                        case 4:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        }))
                    }, p("usagestatus.product.penalty.title")))), Object(b.a)(S.productId) !== m.e.NOTE && a.a.createElement("li", null, p("usagestatus.product.desc.cancelAll"))), a.a.createElement("div", {
                        className: "btn_cover"
                    }, a.a.createElement(o.d, {
                        label: p("common.cancel"),
                        onClick: function() {
                            return u()
                        }
                    }), a.a.createElement(o.d, {
                        label: p("usagestatus.product.btn.cancellation"),
                        type: "outlined",
                        color: "red-border",
                        onClick: function() {
                            return V(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var t, r;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (!y) {
                                                e.next = 3;
                                                break
                                            }
                                            return e.next = 3, A(i, y.productId);
                                        case 3:
                                            if (t = function(e) {
                                                    return Object(g.b)(e) || Object(g.c)(e) || Object(g.a)(e)
                                                }, !y || !t(y.productId) || i.some((function(e) {
                                                    var n = e.productId,
                                                        r = e.status;
                                                    return s.productId !== n && Object(g.e)(n) && t(n) && r === G.f.ACTIVE
                                                })) || !i.some((function(e) {
                                                    var t = e.productId,
                                                        n = e.status;
                                                    return Object(g.f)(t) && n === G.f.ACTIVE
                                                }))) {
                                                e.next = 7;
                                                break
                                            }
                                            return r = h.d[s.productId], e.abrupt("return", Object(I.c)({
                                                type: "alert",
                                                title: p("usagestatus.product.cancellation.layer.fail.title", {
                                                    productName: r
                                                }),
                                                description: p("usagestatus.product.cancellation.layer.fail.desc.sstg", {
                                                    productName: r
                                                }),
                                                onConfirm: I.c.close
                                            }));
                                        case 7:
                                            n({
                                                subscription: y,
                                                optionProducts: null == d ? void 0 : d.filter((function(e) {
                                                    return N.includes(e.optionProductId)
                                                }))
                                            });
                                        case 8:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        },
                        disabled: !y && 0 === N.length
                    })), C && a.a.createElement(F.a, {
                        data: C,
                        onClose: function() {
                            return R(null)
                        }
                    }))
                },
                K = n(15),
                B = n(2297),
                W = function(e) {
                    var t = e.subscription,
                        n = e.optionProducts,
                        r = e.onAgree,
                        o = e.onDisagree,
                        u = Object(c.a)().t,
                        i = Object(K.e)().data.partnership,
                        l = null == n ? void 0 : n.some((function(e) {
                            return "BEFORE_CUSTOMER_AGREE" === e.status && [m.d.COC, m.d.TXI].includes(e.optionProductId)
                        })),
                        s = null == n ? void 0 : n.some((function(e) {
                            return Object(O.b)(e.optionProductId)
                        }));
                    return a.a.createElement("div", {
                        className: "options"
                    }, a.a.createElement("dl", {
                        className: M()("option_item", {
                            prod_name_extended: s
                        })
                    }, (null == t ? void 0 : t.productId) && a.a.createElement(a.a.Fragment, null, a.a.createElement("dt", {
                        className: "option_name"
                    }, u("usagestatus.product.renewal.plan")), a.a.createElement("dd", null, a.a.createElement("div", {
                        className: "prod_name"
                    }, Object(b.k)(t.productId) ? h.d[t.productId] : Object(O.d)(Object(b.a)(t.productId)) ? u("usagestatus.product.renewal.layer.done.info.paid") : h.b[null == t ? void 0 : t.productId]), a.a.createElement("div", {
                        className: "info"
                    }, a.a.createElement("span", {
                        className: "text_cover"
                    }, "".concat(k.DateTime.fromFormat(null == t ? void 0 : t.planStartDate, "yyyy-MM-dd").toFormat("yyyy.MM.dd"), " ~ ").concat((null == t ? void 0 : t.planEndDate) ? k.DateTime.fromFormat(null == t ? void 0 : t.planEndDate, "yyyy-MM-dd").toFormat("yyyy.MM.dd") : "")), "FREE" !== t.plan && a.a.createElement("span", {
                        className: "text_cover"
                    }, "MONTHLY" === t.plan ? u("monthly.table.contract.monthly") : "ANNUAL" === t.plan ? u("monthly.table.contract.annual") : u("pay.usagestatus.dashboard.attr.trial_kr"))))), n && n.length > 0 && a.a.createElement(a.a.Fragment, null, a.a.createElement("dt", {
                        className: "option_name"
                    }, u("usagestatus.product.renewal.option")), n.map((function(e) {
                        return a.a.createElement("dd", {
                            key: e.subOptionId
                        }, a.a.createElement("div", {
                            className: "prod_name"
                        }, h.a[e.subOptionId], Object(O.b)(e.optionProductId) && e.itemCount && ", ".concat(u("ainote.option.count.variable", {
                            n: e.itemCount
                        })), l && [m.d.COC, m.d.TXI].includes(e.optionProductId) && a.a.createElement("span", {
                            className: "ico_warn"
                        }, a.a.createElement("i", {
                            className: "blind"
                        }, u("audit.freeplan.info.warning"))), !i && m.d.RECORDING_TRANS_SUMMARY_ONCE_CHARGE === e.optionProductId && a.a.createElement("a", {
                            href: "#",
                            className: "btn_point_link",
                            onClick: Object(f.a)((function() {
                                return function(e) {
                                    B.a.open({
                                        optionProduct: e,
                                        onClose: function(e) {
                                            B.a.close(), e && window.location.reload()
                                        }
                                    })
                                }(e)
                            }))
                        }, u("option.product.add.btn"))), a.a.createElement("div", {
                            className: "info"
                        }, l && [m.d.COC, m.d.TXI].includes(e.optionProductId) ? a.a.createElement(a.a.Fragment, null, a.a.createElement("span", {
                            className: "text_cover"
                        }, a.a.createElement("span", {
                            className: "darker"
                        }, u("usagestatus.product.agree.desc")), a.a.createElement("button", {
                            type: "button",
                            className: "btn_point_link",
                            onClick: function() {
                                return r()
                            }
                        }, u("purchase.products.checkout.clauseAgree"))), a.a.createElement("span", {
                            className: "text_cover"
                        }, a.a.createElement("button", {
                            type: "button",
                            className: "btn_gray_link",
                            onClick: function() {
                                o(e.subscriptionId, e.optionProductId, !0)
                            }
                        }, u("usagestatus.product.agree.btn.disagree")))) : a.a.createElement(a.a.Fragment, null, !Object(O.c)(e.optionProductId) && (null == e ? void 0 : e.planStartDate) && a.a.createElement("span", {
                            className: "text_cover"
                        }, "".concat((null == e ? void 0 : e.planStartDate) && k.DateTime.fromFormat(null == e ? void 0 : e.planStartDate, "yyyy-MM-dd").toFormat("yyyy.MM.dd"), " ~ ").concat((null == e ? void 0 : e.planEndDate) && k.DateTime.fromFormat(null == e ? void 0 : e.planEndDate, "yyyy-MM-dd").toFormat("yyyy.MM.dd"))), "TRIAL" === e.plan && a.a.createElement("span", {
                            className: "text_cover"
                        }, u("pay.usagestatus.dashboard.attr.trial_kr")))))
                    })))))
                },
                $ = n(7),
                q = n.n($),
                Z = function(e) {
                    var t = function(e) {
                        switch (e) {
                            case m.d.RECORDING_TRANS_SUMMARY_MONTHLY_CHARGE:
                                return a.a.createElement(u.a, {
                                    i18nKey: "option.product.renew.tip2"
                                });
                            default:
                                return null
                        }
                    }(e.optionProductId);
                    return t ? a.a.createElement(o.c, null, a.a.createElement(o.c.Message, null, t)) : null
                };

            function X(e) {
                return (X = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function J(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != X(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != X(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == X(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function z(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, c, u = [],
                            i = !0,
                            l = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = o.call(n)).done) && (u.push(r.value), u.length !== t); i = !0);
                        } catch (e) {
                            l = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (l) throw a
                            }
                        }
                        return u
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Q(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Q(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Q(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var ee = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function c(e) {
                            try {
                                i(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function u(e) {
                            try {
                                i(r.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, u)
                        }
                        i((r = r.apply(e, t || [])).next())
                    }))
                },
                te = function(e) {
                    var t = k.DateTime.fromFormat(e, "yyyy-MM-dd");
                    return {
                        startDate: t.plus({
                            days: 1
                        }),
                        endDate: t.plus({
                            days: 1
                        }).endOf("month")
                    }
                },
                ne = function(e, t) {
                    return "ANNUAL" === t ? function(e) {
                        var t = k.DateTime.fromFormat(e, "yyyy-MM-dd");
                        return {
                            startDate: t.plus({
                                days: 1
                            }),
                            endDate: t.plus({
                                years: 1
                            })
                        }
                    }(e) : te(e)
                },
                re = function(e) {
                    var t, n, i, s = e.products,
                        d = e.productId,
                        p = e.subscription,
                        f = e.optionProducts,
                        b = e.renewal,
                        E = e.onCheckedContractEnd,
                        y = e.onClose,
                        v = e.onCompleteRenewal,
                        T = Object(c.a)().t,
                        C = m.f.CNT_ENT === (null == p ? void 0 : p.productId),
                        A = {
                            sameCondition: "STAY" === (null == b ? void 0 : b.option) && (!f || (null == f ? void 0 : f.every((function(e) {
                                return "STAY" === e.optionProductRenewal.option
                            })))),
                            checkedContractEnd: "CANCEL" === (null == b ? void 0 : b.option),
                            selectedPlan: (null == b ? void 0 : b.productId) || (null == p ? void 0 : p.productId) || d,
                            selectedPricePlan: null !== (n = null !== (t = null == b ? void 0 : b.plan) && void 0 !== t ? t : null == p ? void 0 : p.plan) && void 0 !== n ? n : C ? l.e.ANNUAL : l.e.MONTHLY,
                            optionProductsItemCount: null == f ? void 0 : f.reduce((function(e, t) {
                                return t.optionProductRenewal.itemCount || t.itemCount ? (e[t.optionProductId] = t.optionProductRenewal.itemCount || t.itemCount || "0", e) : e
                            }), {})
                        },
                        R = z(Object(r.useState)(A.sameCondition), 2),
                        S = R[0],
                        P = R[1],
                        D = z(Object(r.useState)(A.checkedContractEnd), 2),
                        w = D[0],
                        x = D[1],
                        j = z(Object(r.useState)(A.selectedPlan), 2),
                        M = j[0],
                        L = j[1],
                        G = z(Object(r.useState)(A.selectedPricePlan), 2),
                        F = G[0],
                        Y = G[1],
                        U = z(Object(r.useState)(A.optionProductsItemCount || {}), 2),
                        V = U[0],
                        H = U[1],
                        K = A.checkedContractEnd !== w || A.sameCondition !== S || A.selectedPlan !== M || A.selectedPricePlan !== F || !q.a.isEqual(A.optionProductsItemCount, V);
                    if (!p) return null;
                    var B = ne(p.planEndDate, null != F ? F : l.e.MONTHLY),
                        W = new m.b(null == p ? void 0 : p.productId),
                        $ = s.filter((function(e) {
                            return e.productGroupId === W.productGroup.productGroupId
                        })),
                        X = $.find((function(e) {
                            return e.productId === p.productId
                        })),
                        Q = W.productGroup.productGroupId === m.e.STORAGE ? $.map((function(e) {
                            return {
                                id: e.productId,
                                label: h.b[e.productId]
                            }
                        })) : $.filter((function(e) {
                            return "PAY" === e.productType && X && e.productGrade >= (null == X ? void 0 : X.productGrade)
                        })).map((function(e) {
                            return {
                                id: e.productId,
                                label: h.b[e.productId]
                            }
                        })),
                        re = p.plan === l.e.MONTHLY ? [{
                            id: l.e.MONTHLY,
                            label: T("monthly.table.contract.monthly"),
                            disabled: C
                        }, {
                            id: l.e.ANNUAL,
                            label: T("monthly.table.contract.annual")
                        }] : [{
                            id: l.e.ANNUAL,
                            label: T("monthly.table.contract.annual")
                        }, {
                            id: l.e.MONTHLY,
                            label: T("monthly.table.contract.monthly"),
                            disabled: C
                        }],
                        ae = function(e) {
                            return ee(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            return t.next = 2, E("CANCEL" === (null == e ? void 0 : e.option));
                                        case 2:
                                            return t.next = 4, y(!!e);
                                        case 4:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })))
                        };
                    return a.a.createElement("div", {
                        className: "options set_renew"
                    }, a.a.createElement(o.e, {
                        label: T("usagestatus.product.renewal.sameCondition"),
                        checked: S,
                        disabled: w,
                        onChange: function(e) {
                            var t = e.target.checked;
                            P(t), t && (x(!1), E(!1), L(p.productId), Y(p.plan), H((null == f ? void 0 : f.reduce((function(e, t) {
                                return t.optionProductRenewal.itemCount || t.itemCount ? (e[t.optionProductId] = t.itemCount || "0", e) : e
                            }), {})) || {}))
                        }
                    }), a.a.createElement("dl", {
                        className: "option_item"
                    }, a.a.createElement("dt", {
                        className: "option_name"
                    }, T("usagestatus.product.renewal.plan")), a.a.createElement("dd", null, a.a.createElement("div", {
                        className: "prod_name"
                    }, a.a.createElement(o.p, {
                        options: Q,
                        selectedId: M || (null == b ? void 0 : b.productId) || d,
                        onSelect: function(e) {
                            L(e.id)
                        },
                        disabled: S || w || Q.length <= 1
                    })), a.a.createElement("div", {
                        className: "info"
                    }, a.a.createElement("span", {
                        className: "text_cover"
                    }, B.startDate.toFormat("yyyy.MM.dd"), " ~ ", B.endDate.toFormat("yyyy.MM.dd")), a.a.createElement(o.p, {
                        options: re,
                        selectedId: null !== (i = null != F ? F : null == b ? void 0 : b.plan) && void 0 !== i ? i : C ? l.e.ANNUAL : l.e.MONTHLY,
                        onSelect: function(e) {
                            Y(e.id)
                        },
                        disabled: S || w
                    }), a.a.createElement(o.e, {
                        label: T("usagestatus.product.renewal.dontRenew"),
                        checked: w,
                        onChange: function(e) {
                            var t = e.target.checked;
                            x(t), E(t), t && (L(A.selectedPlan), Y(A.selectedPricePlan), H((null == f ? void 0 : f.reduce((function(e, t) {
                                return t.optionProductRenewal.itemCount || t.itemCount ? (e[t.optionProductId] = t.itemCount || "0", e) : e
                            }), {})) || {}))
                        },
                        disabled: S
                    }))), f && (null == f ? void 0 : f.length) > 0 && a.a.createElement(a.a.Fragment, null, a.a.createElement("dt", {
                        className: "option_name"
                    }, T("usagestatus.product.renewal.option")), f.map((function(e) {
                        var t, n, r, c, u, i = (t = e.planEndDate, n = p.planEndDate, r = null != F ? F : l.e.MONTHLY, c = ne(n, r), {
                            startDate: (u = te(t)).startDate,
                            endDate: k.DateTime.min(c.endDate, u.endDate)
                        });
                        return a.a.createElement("dd", {
                            key: e.subOptionId
                        }, a.a.createElement("div", {
                            className: "prod_name"
                        }, a.a.createElement("div", {
                            className: "lwds_select_cover"
                        }, a.a.createElement(o.p, {
                            options: [{
                                id: e.subOptionId,
                                label: h.a[e.subOptionId]
                            }],
                            selectedId: e.subOptionId,
                            disabled: !0
                        })), a.a.createElement(Z, {
                            optionProductId: e.optionProductId
                        })), a.a.createElement("div", {
                            className: "info"
                        }, Object(O.b)(e.optionProductId) ? a.a.createElement(a.a.Fragment, null, a.a.createElement("span", {
                            className: "label"
                        }, T("option.product.renew.count")), a.a.createElement("div", {
                            className: "lwds_tf_cover",
                            style: {
                                width: "80px"
                            }
                        }, a.a.createElement("input", {
                            className: "lwds_input",
                            name: e.optionProductId,
                            value: V[e.optionProductId] || "",
                            onChange: function(t) {
                                return function(e, t) {
                                    return ee(void 0, void 0, void 0, regeneratorRuntime.mark((function n() {
                                        var r, a, o;
                                        return regeneratorRuntime.wrap((function(n) {
                                            for (;;) switch (n.prev = n.next) {
                                                case 0:
                                                    if (r = e.target, a = r.name, o = r.value, /^\d*$/.test(o)) {
                                                        n.next = 3;
                                                        break
                                                    }
                                                    return n.abrupt("return");
                                                case 3:
                                                    if (!o.startsWith("0") || "0" === o) {
                                                        n.next = 5;
                                                        break
                                                    }
                                                    return n.abrupt("return");
                                                case 5:
                                                    if (!(o.length > 3)) {
                                                        n.next = 7;
                                                        break
                                                    }
                                                    return n.abrupt("return");
                                                case 7:
                                                    if (!("" !== o && Number(o) > 999)) {
                                                        n.next = 9;
                                                        break
                                                    }
                                                    return n.abrupt("return");
                                                case 9:
                                                    if (H(Object.assign(Object.assign({}, V), J({}, a, o))), "0" !== o) {
                                                        n.next = 13;
                                                        break
                                                    }
                                                    return n.next = 13, Object(I.a)({
                                                        title: T("option.count.error.alert", {
                                                            optionProductName: h.a[t]
                                                        }),
                                                        description: T("option.count.error.desc")
                                                    });
                                                case 13:
                                                case "end":
                                                    return n.stop()
                                            }
                                        }), n)
                                    })))
                                }(t, e.subOptionId)
                            },
                            disabled: S || w
                        }))) : a.a.createElement("span", {
                            className: "text_cover"
                        }, i.startDate.toFormat("yyyy.MM.dd"), " ~ ", i.endDate.toFormat("yyyy.MM.dd"))))
                    })))), a.a.createElement("ul", {
                        className: "lw_note_list"
                    }, a.a.createElement("li", null, T("usagestatus.product.desc.renewalDate")), a.a.createElement("li", null, T("usagestatus.product.desc.penalty")), m.e.NOTE === W.productGroup.productGroupId && a.a.createElement("li", null, T("monthly.note.renewal.guide"))), a.a.createElement("div", {
                        className: "btn_cover"
                    }, a.a.createElement(o.d, {
                        label: T("common.cancel"),
                        onClick: function() {
                            return ae()
                        }
                    }), a.a.createElement(o.d, {
                        label: T("common.save"),
                        type: "contained",
                        onClick: function() {
                            return ee(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var t, n;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (S || !w) {
                                                e.next = 3;
                                                break
                                            }
                                            return e.next = 3, Object(I.e)((function(e, t) {
                                                return {
                                                    type: "alert",
                                                    title: T("usagestatus.product.renewal.layer.dontRenew.title"),
                                                    descriptions: a.a.createElement(a.a.Fragment, null, T("usagestatus.product.renewal.layer.dontRenew.desc"), Object(g.a)(W.productId) && a.a.createElement(a.a.Fragment, null, a.a.createElement("br", null), a.a.createElement("br", null), a.a.createElement(u.a, {
                                                        i18nKey: "usagestatus.product.renewal.layer.dontRenew.desc.support"
                                                    })), (Object(g.b)(W.productId) || Object(g.c)(W.productId) || Object(g.a)(W.productId)) && a.a.createElement(a.a.Fragment, null, a.a.createElement("br", null), a.a.createElement("br", null), a.a.createElement(u.a, {
                                                        i18nKey: "usagestatus.product.renewal.layer.dontRenew.desc.sstg"
                                                    }))),
                                                    checks: T("usagestatus.product.agree"),
                                                    onConfirm: e,
                                                    onCancel: t
                                                }
                                            }));
                                        case 3:
                                            return e.prev = 3, N.a.show(), e.next = 7, l.g.changeRenewal(p.subscriptionId, S ? "STAY" : w ? "CANCEL" : "CHANGE", M && W.productId !== M ? M : null, F && p.plan !== F ? F : null);
                                        case 7:
                                            if (t = e.sent, w || 200 !== t.status) {
                                                e.next = 15;
                                                break
                                            }
                                            return n = [], Object.entries(V).forEach((function(e) {
                                                var r, a = z(e, 2),
                                                    o = a[0],
                                                    c = a[1];
                                                if (c && "0" !== c) {
                                                    var u = S || (null === (r = A.optionProductsItemCount) || void 0 === r ? void 0 : r[o]) === c ? "STAY" : "CHANGE";
                                                    n.push((function() {
                                                        return l.g.changeOptionProductRenewal(t.data.subscriptionId, o, {
                                                            option: u,
                                                            itemCount: c
                                                        })
                                                    }))
                                                }
                                            })), e.next = 13, _.a.serial(n);
                                        case 13:
                                            return e.next = 15, v({
                                                productId: t.data.productId || d,
                                                applyDate: k.DateTime.fromFormat(p.planEndDate, "yyyy-MM-dd").plus({
                                                    days: 1
                                                }).toFormat("yyyy.MM.dd").toString(),
                                                optionProducts: null == f ? void 0 : f.map((function(e) {
                                                    return {
                                                        subOptionId: e.subOptionId,
                                                        itemCount: V[e.optionProductId],
                                                        applyDate: k.DateTime.fromFormat(e.planEndDate, "yyyy-MM-dd").plus({
                                                            days: 1
                                                        }).toFormat("yyyy.MM.dd").toString()
                                                    }
                                                }))
                                            });
                                        case 15:
                                            return e.next = 17, ae(t.data);
                                        case 17:
                                            e.next = 23;
                                            break;
                                        case 19:
                                            return e.prev = 19, e.t0 = e.catch(3), e.next = 23, Object(I.a)({
                                                title: T("common.exception.tit"),
                                                description: T("common.exception.desc")
                                            });
                                        case 23:
                                            return e.prev = 23, N.a.hide(), e.finish(23);
                                        case 26:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e, null, [
                                    [3, 19, 23, 26]
                                ])
                            })))
                        },
                        disabled: !K || Object.values(V || {}).some((function(e) {
                            return "" === e || "0" === e
                        }))
                    })))
                };

            function ae(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, c, u = [],
                            i = !0,
                            l = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = o.call(n)).done) && (u.push(r.value), u.length !== t); i = !0);
                        } catch (e) {
                            l = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (l) throw a
                            }
                        }
                        return u
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return oe(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? oe(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function oe(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var ce = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function c(e) {
                            try {
                                i(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function u(e) {
                            try {
                                i(r.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, u)
                        }
                        i((r = r.apply(e, t || [])).next())
                    }))
                },
                ue = function(e) {
                    var t = e.isPartnerClient,
                        n = void 0 !== t && t,
                        s = e.notFinishedDomainOwnershipCheck,
                        d = void 0 !== s && s,
                        p = e.productId,
                        b = e.products,
                        y = e.subscriptions,
                        v = e.subscription,
                        O = e.renewal,
                        T = e.subscriptionOrders,
                        C = e.apporvalTrialEnd,
                        S = e.optionProducts,
                        P = e.onSwitchPaidReservation,
                        D = e.onCompleteRenewal,
                        w = e.onDelete,
                        x = e.onRefresh,
                        j = Object(c.a)().t,
                        G = Object(i.h)(),
                        F = new m.b(p),
                        Y = Object(r.useContext)(E.a).openTermsAgreeLayer,
                        U = (null == v ? void 0 : v.status) === l.f.BEFORE_CUSTOMER_AGREE,
                        V = null == S ? void 0 : S.some((function(e) {
                            return "BEFORE_CUSTOMER_AGREE" === e.status && [m.d.COC, m.d.TXI].includes(e.optionProductId)
                        })),
                        K = (null == v ? void 0 : v.status) === l.f.ACTIVE && [l.e.FREE, l.e.FREE_LICENSE].includes(v.plan),
                        B = (null == v ? void 0 : v.status) === l.f.ACTIVE && [l.e.TRIAL, l.e.TRIAL_LICENSE].includes(v.plan),
                        $ = (null == v ? void 0 : v.status) === l.f.SUSPENDED_TRIALEND,
                        q = (null == v ? void 0 : v.planEndDate) && Math.ceil(k.DateTime.fromFormat(v.planEndDate, "yyyy-MM-dd").diffNow().as("days")),
                        Z = C && [m.b.attendanceTrial.productId, m.b.financeTrial.productId, m.b.payTrial.productId].includes(p),
                        X = ae(Object(r.useState)(!1), 2),
                        J = X[0],
                        z = X[1],
                        Q = ae(Object(r.useState)(!1), 2),
                        ee = Q[0],
                        te = Q[1],
                        ne = ae(Object(r.useState)(!1), 2),
                        oe = ne[0],
                        ue = ne[1],
                        ie = ae(Object(r.useState)(!1), 2),
                        le = ie[0],
                        se = ie[1],
                        de = ae(Object(r.useState)("CANCEL" === (null == O ? void 0 : O.option)), 2),
                        pe = de[0],
                        me = de[1],
                        fe = "START_PAID_SERVICE" === (null == T ? void 0 : T.type),
                        be = (null == v ? void 0 : v.productId) !== m.f.CNT_ENT && !K && !B && !$,
                        Ee = (null == v ? void 0 : v.productId) !== m.f.CNT_ENT && !K && (!(B || $) || fe),
                        ye = Object(r.useContext)(E.a),
                        ve = ye.checkSuspendedOverDue,
                        _e = ye.checkDomainStatus,
                        Ie = Object(g.j)(),
                        Ne = function() {
                            Y()
                        },
                        Oe = function(e, t, n) {
                            return ce(void 0, void 0, void 0, regeneratorRuntime.mark((function r() {
                                var o, c, i, s, d, p, m;
                                return regeneratorRuntime.wrap((function(r) {
                                    for (;;) switch (r.prev = r.next) {
                                        case 0:
                                            if (v) {
                                                r.next = 2;
                                                break
                                            }
                                            return r.abrupt("return");
                                        case 2:
                                            if (n || !Object(g.a)(v.productId)) {
                                                r.next = 8;
                                                break
                                            }
                                            if (!((o = y.filter((function(e) {
                                                    return Object(g.g)(e.productId) && [l.f.ACTIVE, l.f.BEFORE_CUSTOMER_AGREE].includes(e.status)
                                                }))).length > 0)) {
                                                r.next = 8;
                                                break
                                            }
                                            return c = o.map((function(e) {
                                                return h.d[e.productId]
                                            })), r.next = 8, Object(I.c)((function(e, t) {
                                                return {
                                                    type: "alert",
                                                    title: j("usagestatus.product.agree.cancelBlock.title", {
                                                        productName: h.d[null == v ? void 0 : v.productId]
                                                    }),
                                                    description: 1 === c.length ? a.a.createElement(u.a, {
                                                        i18nKey: "usagestatus.product.agree.cancelBlock.body.support",
                                                        values: {
                                                            ProductName1: c[0]
                                                        }
                                                    }) : 2 === c.length ? a.a.createElement(u.a, {
                                                        i18nKey: "usagestatus.product.agree.cancelBlock.body.support2",
                                                        values: {
                                                            ProductName1: c[0],
                                                            ProductName2: c[1]
                                                        }
                                                    }) : a.a.createElement(u.a, {
                                                        i18nKey: "usagestatus.product.agree.cancelBlock.body.support3",
                                                        values: {
                                                            ProductName1: c[0],
                                                            ProductName2: c[1],
                                                            ProductName3: c[2]
                                                        }
                                                    }),
                                                    onConfirm: t
                                                }
                                            }));
                                        case 8:
                                            if (i = function(e) {
                                                    return Object(g.b)(e) || Object(g.c)(e) || Object(g.a)(e)
                                                }, s = y.some((function(e) {
                                                    var t = e.productId,
                                                        n = e.status;
                                                    return t !== v.productId && i(t) && [l.f.ACTIVE, l.f.BEFORE_CUSTOMER_AGREE].includes(n)
                                                })), d = function(e) {
                                                    var t = e.productId,
                                                        n = e.status;
                                                    return Object(g.f)(t) && n === l.f.BEFORE_CUSTOMER_AGREE
                                                }, s || !i(v.productId) || v.status !== l.f.BEFORE_CUSTOMER_AGREE || !y.some(d)) {
                                                r.next = 13;
                                                break
                                            }
                                            return r.abrupt("return", Object(I.c)({
                                                type: "alert",
                                                title: j("usagestatus.product.agree.cancelBlock.title", {
                                                    productName: h.d[v.productId]
                                                }),
                                                description: j("usagestatus.product.agree.cancelBlock.body.sstg", {
                                                    productName: h.d[v.productId]
                                                }),
                                                onConfirm: I.c.close
                                            }));
                                        case 13:
                                            return r.next = 15, Object(I.c)((function(e, t) {
                                                return {
                                                    type: "alert",
                                                    title: j("Usagestatus.product.agree.cancelAlert"),
                                                    description: j("Usagestatus.product.agree.cancelAlert.desc"),
                                                    onConfirm: e,
                                                    onCancel: t
                                                }
                                            }));
                                        case 15:
                                            if (r.prev = 15, N.a.show(), !n || !t) {
                                                r.next = 20;
                                                break
                                            }
                                            return r.next = 20, l.g.rejectOptionProducts(e, t);
                                        case 20:
                                            if (n) {
                                                r.next = 27;
                                                break
                                            }
                                            return p = [], null == (m = null == S ? void 0 : S.filter((function(e) {
                                                return "BEFORE_CUSTOMER_AGREE" === e.status
                                            }))) || m.forEach((function(e) {
                                                p.push((function() {
                                                    return l.g.rejectOptionProducts(e.subscriptionId, e.optionProductId)
                                                }))
                                            })), p.push((function() {
                                                return l.g.rejectSubscriptions(e)
                                            })), r.next = 27, _.a.serial(p);
                                        case 27:
                                            return r.next = 29, Object(I.c)((function(e) {
                                                return {
                                                    title: j("additionalAgree.alert.cancelApply.done.title"),
                                                    description: j("additionalAgree.alert.cancelApply.done.desc"),
                                                    onConfirm: e
                                                }
                                            }));
                                        case 29:
                                            return r.next = 31, x(!0);
                                        case 31:
                                            r.next = 37;
                                            break;
                                        case 33:
                                            return r.prev = 33, r.t0 = r.catch(15), r.next = 37, Object(I.a)((function(e, t) {
                                                return {
                                                    title: j("common.exception.tit"),
                                                    description: j("common.exception.desc"),
                                                    onConfirm: t
                                                }
                                            }));
                                        case 37:
                                            return r.prev = 37, N.a.hide(), r.finish(37);
                                        case 40:
                                        case "end":
                                            return r.stop()
                                    }
                                }), r, null, [
                                    [15, 33, 37, 40]
                                ])
                            })))
                        };
                    return Object(r.useEffect)((function() {
                        void 0 !== U && void 0 !== V && (z(!U && V), te(!U && V))
                    }), [v, U, V]), a.a.createElement("li", {
                        className: $ || Z ? "expired" : ""
                    }, a.a.createElement("div", {
                        className: M()("item_status", {
                            not_agree: U && !V
                        }),
                        onClick: function() {
                            U && !V || (J ? (z(!1), ue(!1), se(!1), te(!1)) : (z(!0), te(!0)))
                        }
                    }, a.a.createElement("span", {
                        className: M()("thumbnail", L.a[p])
                    }), a.a.createElement("div", {
                        className: "title"
                    }, a.a.createElement("strong", {
                        className: "product_name"
                    }, h.d[p]), U ? a.a.createElement("div", {
                        className: "lwds_bubbletip"
                    }, a.a.createElement(o.b, {
                        className: "ico_warn_tip"
                    }, a.a.createElement("i", {
                        className: "blind"
                    }, j("common.help")))) : $ || Z ? a.a.createElement("span", {
                        className: "badge gray"
                    }, j("purchase.products.trialExpired.tag")) : v && v.status === l.f.ACTIVE && "TRIAL" === v.plan && a.a.createElement("span", {
                        className: "badge blue"
                    }, j("purchase.products.trial.tag"))), a.a.createElement("div", {
                        className: "infomation"
                    }, U ? a.a.createElement(a.a.Fragment, null, a.a.createElement("span", {
                        className: "text_cover"
                    }, a.a.createElement("span", {
                        className: "darker"
                    }, j("usagestatus.product.agree.desc")), a.a.createElement("button", {
                        type: "button",
                        className: "btn_point_link",
                        onClick: Object(f.b)((function() {
                            return Ne()
                        }))
                    }, j("purchase.products.checkout.clauseAgree"))), a.a.createElement("span", {
                        className: "text_cover"
                    }, a.a.createElement("button", {
                        type: "button",
                        className: "btn_gray_link",
                        onClick: Object(f.b)((function() {
                            return Oe(v.subscriptionId)
                        }))
                    }, j("usagestatus.product.agree.btn.disagree")))) : a.a.createElement(a.a.Fragment, null, "TRIAL" === (null == v ? void 0 : v.plan) && a.a.createElement("span", {
                        className: "text_cover"
                    }, j($ || Z ? "usagestatus.product.trialExpired" : "pay.usagestatus.dashboard.attr.trial_kr")), a.a.createElement("span", {
                        className: "text_cover"
                    }, (null == v ? void 0 : v.planStartDate) && "".concat(k.DateTime.fromFormat(null == v ? void 0 : v.planStartDate, "yyyy-MM-dd").toFormat("yyyy.MM.dd"), " ~ "), (null == v ? void 0 : v.planEndDate) && "".concat(k.DateTime.fromFormat(null == v ? void 0 : v.planEndDate, "yyyy-MM-dd").toFormat("yyyy.MM.dd"))), "MONTHLY" === (null == v ? void 0 : v.plan) ? a.a.createElement("span", {
                        className: "text_cover"
                    }, j("monthly.table.contract.monthly"), " ", (oe && pe || !oe && "CANCEL" === (null == O ? void 0 : O.option)) && a.a.createElement("span", {
                        className: "text_weak"
                    }, "(", j("usagestatus.product.renewal.dontRenew"), ")")) : "ANNUAL" === (null == v ? void 0 : v.plan) ? a.a.createElement("span", {
                        className: "text_cover"
                    }, j("monthly.table.contract.annual"), " ", (oe && pe || !oe && "CANCEL" === (null == O ? void 0 : O.option)) && a.a.createElement("span", {
                        className: "text_weak"
                    }, "(", j("usagestatus.product.renewal.dontRenew"), ")")) : "START_PAID_SERVICE" === (null == T ? void 0 : T.type) ? a.a.createElement("span", {
                        className: "text_cover point_blue"
                    }, j("purchase.products.inuse.swtchPaidResv.date", {
                        reservDate: k.DateTime.fromFormat(T.applyDate, "yyyy-MM-dd").toFormat("yyyy.MM.dd")
                    })) : (null == v ? void 0 : v.planEndDate) ? a.a.createElement(a.a.Fragment, null, $ || Z ? a.a.createElement("span", {
                        className: "text_cover point_red"
                    }, j("usagestatus.product.expirationDday", {
                        dday: Math.ceil(k.DateTime.fromFormat(null == v ? void 0 : v.planEndDate, "yyyy-MM-dd").plus({
                            days: 30
                        }).diffNow().as("days"))
                    })) : a.a.createElement("span", {
                        className: "text_cover point_red"
                    }, j("usagestatus.product.trialDday", {
                        dday: Math.ceil(k.DateTime.fromFormat(null == v ? void 0 : v.planEndDate, "yyyy-MM-dd").diffNow().as("days"))
                    }))) : null)), !n && !U && a.a.createElement("div", {
                        className: "action_cover"
                    }, "START_PAID_SERVICE" !== (null == T ? void 0 : T.type) && (K || B || $) && a.a.createElement(o.d, {
                        label: j("usagestatus.product.btn.paidConversion"),
                        type: "contained",
                        onClick: Object(f.b)((function() {
                            return ce(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.next = 2, ve();
                                        case 2:
                                            if (e.t0 = e.sent, !e.t0) {
                                                e.next = 5;
                                                break
                                            }
                                            e.t0 = _e();
                                        case 5:
                                            if (!e.t0) {
                                                e.next = 7;
                                                break
                                            }
                                            ce(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                                return regeneratorRuntime.wrap((function(e) {
                                                    for (;;) switch (e.prev = e.next) {
                                                        case 0:
                                                            return e.next = 2, Ie();
                                                        case 2:
                                                            e.sent && G.push({
                                                                pathname: "/billing/apply-product/".concat(F.productGroup.productGroupId),
                                                                state: {
                                                                    productGroupId: F.productGroup.productGroupId
                                                                }
                                                            });
                                                        case 4:
                                                        case "end":
                                                            return e.stop()
                                                    }
                                                }), e)
                                            })));
                                        case 7:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        })),
                        disabled: d
                    }), (q && q < 1 || $) && [m.b.coreTrial.productId, m.b.coreStandard.productId, m.b.coreStandardPlus.productId].includes(p) && !(T && "START_PAID_SERVICE" === T.type) && a.a.createElement(o.d, {
                        label: j("usagestatus.product.btn.freeplan"),
                        onClick: Object(f.b)((function() {
                            return ce(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.next = 2, ve();
                                        case 2:
                                            if (e.t0 = e.sent, !e.t0) {
                                                e.next = 5;
                                                break
                                            }
                                            e.t0 = _e();
                                        case 5:
                                            if (!e.t0) {
                                                e.next = 10;
                                                break
                                            }
                                            return e.next = 8, Ie();
                                        case 8:
                                            e.sent && G.push({
                                                pathname: "/billing/apply-product/".concat(F.productGroup.productGroupId),
                                                state: {
                                                    productGroupId: F.productGroup.productGroupId
                                                }
                                            });
                                        case 10:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        })),
                        disabled: d
                    })), (!U || V) && a.a.createElement("button", {
                        type: "button",
                        className: M()("btn_toggle_option", {
                            selected: ee
                        })
                    }, a.a.createElement("i", {
                        className: "blind"
                    }, j("common.viewdetail")))), J && a.a.createElement("div", {
                        className: "option_cover"
                    }, !n && a.a.createElement("div", {
                        className: "upper_btn_cover"
                    }, be && a.a.createElement("button", {
                        type: "button",
                        className: M()("btn_option_select", {
                            selected: oe
                        }),
                        onClick: function() {
                            _e() && (oe ? (ue(!1), te(!0)) : (ue(!0), se(!1), te(!1)))
                        }
                    }, j("usagestatus.product.btn.renewal")), a.a.createElement("button", {
                        type: "button",
                        className: M()("btn_option_select", {
                            selected: le
                        }),
                        onClick: function() {
                            return ce(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (v) {
                                                e.next = 2;
                                                break
                                            }
                                            return e.abrupt("return");
                                        case 2:
                                            if (!T || "START_PAID_SERVICE" !== T.type) {
                                                e.next = 5;
                                                break
                                            }
                                            return e.next = 5, Object(I.c)((function(e, t) {
                                                return {
                                                    type: "alert",
                                                    title: j("usagestatus.product.cancellation.layer.fail.title", {
                                                        productName: h.d[T.productId]
                                                    }),
                                                    description: j("usagestatus.product.cancellation.layer.fail.desc.reservedConversion"),
                                                    onConfirm: t
                                                }
                                            }));
                                        case 5:
                                            if (!B && !$) {
                                                e.next = 12;
                                                break
                                            }
                                            return e.next = 8, A(y, p);
                                        case 8:
                                            return e.next = 10, Object(I.e)((function(e) {
                                                return {
                                                    type: "alert",
                                                    title: j("usagestatus.product.trialCancellation.layer.confirm.title"),
                                                    description: a.a.createElement("strong", null, j("usagestatus.product.trialCancellation.layer.confirm.desc.notAvailable")),
                                                    checks: j("usagestatus.product.agree"),
                                                    onCancel: e,
                                                    onDelete: function() {
                                                        return ce(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                                            var t;
                                                            return regeneratorRuntime.wrap((function(e) {
                                                                for (;;) switch (e.prev = e.next) {
                                                                    case 0:
                                                                        return e.prev = 0, I.e.close(), N.a.show(), t = [], S && S.length > 0 && S.forEach((function(e) {
                                                                            t.push((function() {
                                                                                return l.g.deleteOptionProducts(e.subscriptionId, e.optionProductId)
                                                                            }))
                                                                        })), t.push((function() {
                                                                            return l.g.deleteSubscriptions(v.subscriptionId)
                                                                        })), e.next = 8, _.a.serial(t);
                                                                    case 8:
                                                                        return e.next = 10, R(v, S);
                                                                    case 10:
                                                                        e.next = 16;
                                                                        break;
                                                                    case 12:
                                                                        return e.prev = 12, e.t0 = e.catch(0), e.next = 16, Object(I.a)((function(e, t) {
                                                                            return {
                                                                                title: j("common.exception.tit"),
                                                                                description: j("common.exception.desc"),
                                                                                onConfirm: t
                                                                            }
                                                                        }));
                                                                    case 16:
                                                                        return e.prev = 16, N.a.hide(), e.finish(16);
                                                                    case 19:
                                                                        return e.next = 21, x(!0);
                                                                    case 21:
                                                                    case "end":
                                                                        return e.stop()
                                                                }
                                                            }), e, null, [
                                                                [0, 12, 16, 19]
                                                            ])
                                                        })))
                                                    },
                                                    deleteLabel: j("usagestatus.product.btn.cancellation")
                                                }
                                            }));
                                        case 10:
                                            e.next = 13;
                                            break;
                                        case 12:
                                            le ? (se(!1), te(!0)) : (se(!0), ue(!1), te(!1));
                                        case 13:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        }
                    }, j("usagestatus.product.btn.cancellation")), Ee && a.a.createElement("button", {
                        type: "button",
                        className: "lwds_button side_btn",
                        onClick: function() {
                            return ce(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (!_e()) {
                                                e.next = 11;
                                                break
                                            }
                                            return e.next = 3, Ie();
                                        case 3:
                                            if ("TRIAL" !== (null == v ? void 0 : v.plan) || "START_PAID_SERVICE" !== (null == T ? void 0 : T.type)) {
                                                e.next = 7;
                                                break
                                            }
                                            P({
                                                subscription: v,
                                                optionProducts: S,
                                                subscriptionOrders: T
                                            }), e.next = 11;
                                            break;
                                        case 7:
                                            return e.next = 9, ve();
                                        case 9:
                                            if (!e.sent) {
                                                e.next = 11;
                                                break
                                            }
                                            G.push({
                                                pathname: "/billing/apply-product/".concat(F.productGroup.productGroupId),
                                                state: {
                                                    productGroupId: F.productGroup.productGroupId
                                                }
                                            });
                                        case 11:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        }
                    }, [l.e.TRIAL, l.e.TRIAL_LICENSE].includes(null == v ? void 0 : v.plan) && "START_PAID_SERVICE" === (null == T ? void 0 : T.type) ? j("purchase.products.btn.changeReservation") : j("usagestatus.product.btn.upgrade"))), ee && !(oe || le) && a.a.createElement(W, {
                        subscription: v,
                        optionProducts: S,
                        onAgree: Ne,
                        onDisagree: Oe
                    }), oe && !le && a.a.createElement(re, {
                        subscription: v,
                        productId: p,
                        optionProducts: null == S ? void 0 : S.filter((function(e) {
                            var t = e.optionProductId;
                            return m.d.RECORDING_TRANS_SUMMARY_ONCE_CHARGE !== t
                        })),
                        products: b,
                        renewal: O,
                        onCheckedContractEnd: function(e) {
                            me(e)
                        },
                        onClose: function(e) {
                            ue(!1), te(!0), e && x(!1)
                        },
                        onCompleteRenewal: function(e) {
                            D(e)
                        }
                    }), le && !oe && a.a.createElement(H, {
                        data: {
                            subscription: v,
                            subscriptions: y,
                            optionProducts: S
                        },
                        onDelete: function(e) {
                            w(e)
                        },
                        onClose: function() {
                            se(!1), te(!0)
                        }
                    })))
                },
                ie = function(e) {
                    var t, n = e.data,
                        r = e.onClose,
                        i = Object(c.a)().t;
                    return a.a.createElement(v.a, null, a.a.createElement(y.a, {
                        className: "ly_common ly_product_plan"
                    }, a.a.createElement("h3", {
                        className: "tit"
                    }, a.a.createElement(u.a, {
                        i18nKey: "usagestatus.product.renewal.layer.done.title"
                    })), a.a.createElement("div", {
                        className: "scroller"
                    }, a.a.createElement("ul", {
                        className: "apply_date"
                    }, a.a.createElement("li", null, a.a.createElement("span", {
                        className: "plan_name"
                    }, h.d[n.productId]), " :", " ", Object(O.d)(Object(b.a)(n.productId)) ? i("usagestatus.product.renewal.layer.done.info.paid") : h.b[n.productId], " ", i("usagestatus.product.renewal.layer.done.date", {
                        date: n.applyDate
                    })), null === (t = n.optionProducts) || void 0 === t ? void 0 : t.map((function(e) {
                        return a.a.createElement("li", null, a.a.createElement("span", {
                            className: "plan_name"
                        }, h.a[e.subOptionId]), " ", ": ", i("usagestatus.product.renewal.layer.done.info.paid"), Object(O.b)(e.subOptionId) && e.itemCount && ", ".concat(i("ainote.option.count.variable", {
                            n: e.itemCount
                        })), " ", i("usagestatus.product.renewal.layer.done.date", {
                            date: e.applyDate
                        }))
                    })))), a.a.createElement("div", {
                        className: "btn_box"
                    }, a.a.createElement(o.d, {
                        type: "contained",
                        label: i("common.confirm"),
                        onClick: function() {
                            return r()
                        }
                    })), a.a.createElement("button", {
                        type: "button",
                        className: "btn_close",
                        onClick: function() {
                            return r()
                        }
                    }, i("common.close"))))
                },
                le = n(141),
                se = n(1758),
                de = n(1704);

            function pe(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, c, u = [],
                            i = !0,
                            l = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = o.call(n)).done) && (u.push(r.value), u.length !== t); i = !0);
                        } catch (e) {
                            l = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (l) throw a
                            }
                        }
                        return u
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return me(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? me(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function me(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var fe = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function c(e) {
                            try {
                                i(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function u(e) {
                            try {
                                i(r.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, u)
                        }
                        i((r = r.apply(e, t || [])).next())
                    }))
                },
                be = "yyyy.MM.dd",
                Ee = k.DateTime.local().setZone("UTC+9").plus({
                    days: 1
                }).toFormat(be),
                ye = function(e) {
                    var t = e.data,
                        n = e.onClose,
                        i = k.DateTime.fromFormat(t.subscription.planEndDate, "yyyy-MM-dd").plus({
                            days: 30
                        }).toFormat(be),
                        d = Object(c.a)().t,
                        p = pe(Object(r.useState)((function() {
                            return t.subscriptionOrders.applyDate ? k.DateTime.fromFormat(t.subscriptionOrders.applyDate, "yyyy-MM-dd").toFormat(be) : Object(g.h)(t.subscription.productId) && "ACTIVE" === t.subscription.status ? k.DateTime.fromFormat(t.subscription.planEndDate, "yyyy-MM-dd").plus({
                                day: 1
                            }).toFormat(be) : Ee
                        })), 2),
                        m = p[0],
                        f = p[1],
                        E = pe(Object(r.useState)("RESERVATION"), 2),
                        T = E[0],
                        C = E[1],
                        A = function(e) {
                            var n = e.subscriptionId,
                                r = e.type;
                            return n === t.subscriptionOrders.subscriptionId && [l.c.START_PAID_SERVICE, l.c.APPLY].includes(r)
                        };
                    return a.a.createElement(v.a, null, a.a.createElement(y.a, {
                        className: "ly_common ly_product_plan"
                    }, a.a.createElement("h3", {
                        className: "tit"
                    }, d("purchase.products.inuse.swtchPaidRes.layer.title")), a.a.createElement("div", {
                        className: "scroller"
                    }, a.a.createElement("p", {
                        className: "desc"
                    }, a.a.createElement(u.a, {
                        i18nKey: "purchase.products.inuse.swtchPaidRes.layer.desc"
                    })), a.a.createElement("div", {
                        className: "summary_box"
                    }, a.a.createElement("dl", null, a.a.createElement("dt", {
                        className: "title"
                    }, d("purchase.products.inuse.swtchPaidRes.layer.productName")), a.a.createElement("dd", {
                        className: "value"
                    }, a.a.createElement("span", {
                        className: "text_cover"
                    }, a.a.createElement("strong", null, d("cal_prefix_basic"), " ", h.d[t.subscriptionOrders.productId], " ", !Object(O.d)(Object(b.a)(t.subscriptionOrders.productId)) && h.b[t.subscriptionOrders.productId])), t.optionProductOrders && t.optionProductOrders.some(A) && a.a.createElement("span", {
                        className: "text_cover"
                    }, a.a.createElement("strong", null, d("purchase.products.inuse.swtchPaidRes.layer.prefixOption"), " ", t.optionProductOrders.filter(A).sort((function(e, t) {
                        return s.a[e.optionProductId] - s.a[t.optionProductId]
                    })).map((function(e) {
                        return "".concat(h.a[e.subOptionId], " ").concat(Object(O.b)(e.optionProductId) && e.itemCount ? d("ainote.option.count.variable", {
                            n: Object(de.a)(e.itemCount)
                        }) : "")
                    })).join(", ")))), a.a.createElement("dt", {
                        className: "title"
                    }, d("purchase.products.inuse.swtchPaidRes.layer.date")), a.a.createElement("dd", {
                        className: "value"
                    }, a.a.createElement("div", {
                        className: "lwds_radio_cover"
                    }, a.a.createElement("input", {
                        type: "radio",
                        className: "lwds_radio",
                        name: "reserve_date",
                        id: "reserve_date01",
                        checked: "IMMEDIATELY" === T,
                        onChange: function() {
                            return C("IMMEDIATELY")
                        }
                    }), a.a.createElement("label", {
                        htmlFor: "reserve_date01"
                    }, d("purchase.products.panel.set.startDate.immed"))), a.a.createElement("div", {
                        className: "sub_option"
                    }, a.a.createElement("div", {
                        className: "lwds_radio_cover"
                    }, a.a.createElement("input", {
                        type: "radio",
                        className: "lwds_radio",
                        name: "reserve_date",
                        id: "reserve_date02",
                        checked: "RESERVATION" === T,
                        onChange: function() {
                            return C("RESERVATION")
                        }
                    }), a.a.createElement("label", {
                        htmlFor: "reserve_date02"
                    }, d("purchase.products.panel.set.startDate.reserv"))), a.a.createElement(se.a, {
                        value: m,
                        format: be,
                        onChange: function(e) {
                            f(e)
                        },
                        minValue: Ee,
                        maxValue: i,
                        showTodayButton: !1,
                        disabled: "RESERVATION" !== T
                    })), a.a.createElement("div", {
                        className: "lwds_radio_cover"
                    }, a.a.createElement("input", {
                        type: "radio",
                        className: "lwds_radio",
                        name: "reserve_date",
                        id: "reserve_date03",
                        checked: "CANCEL" === T,
                        onChange: function() {
                            return C("CANCEL")
                        }
                    }), a.a.createElement("label", {
                        htmlFor: "reserve_date03"
                    }, d("purchase.products.inuse.swtchPaidRes.layer.resCancelBtn")))))), a.a.createElement("ul", {
                        className: "lw_note_list"
                    }, a.a.createElement("li", null, d("purchase.products.inuse.swtchPaidRes.layer.dateSetting")))), a.a.createElement("div", {
                        className: "btn_box"
                    }, a.a.createElement(o.d, {
                        label: d("common.cancel"),
                        onClick: function() {
                            return n()
                        }
                    }), a.a.createElement(o.d, {
                        label: d("common.confirm"),
                        type: "contained",
                        onClick: function() {
                            return fe(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var r, o, c, i, s, p, f;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (e.prev = 0, N.a.show(), "IMMEDIATELY" !== T) {
                                                e.next = 33;
                                                break
                                            }
                                            if (null === (r = t.subscriptionOrders.licenseCount)) {
                                                e.next = 12;
                                                break
                                            }
                                            return e.next = 7, le.f.getUserCount().then((function(e) {
                                                return e.data.totalCount
                                            }));
                                        case 7:
                                            if (o = e.sent, !(r < o)) {
                                                e.next = 12;
                                                break
                                            }
                                            return e.next = 11, Object(I.a)((function(e, t) {
                                                return {
                                                    title: d("immediate.licenseCount.fail.title"),
                                                    description: d("immediate.licenseCount.fail.desc"),
                                                    onConfirm: t
                                                }
                                            }));
                                        case 11:
                                            return e.abrupt("return");
                                        case 12:
                                            if (!Object(g.g)(t.subscriptionOrders.productId)) {
                                                e.next = 21;
                                                break
                                            }
                                            return e.next = 15, l.g.getSubscriptions();
                                        case 15:
                                            if (c = e.sent.data.subscriptions, !(i = c.find((function(e) {
                                                    return Object(g.a)(e.productId) && Object(g.h)(e.productId)
                                                }))) || ![l.f.ACTIVE, l.f.SUSPENDED_TRIALEND].includes(i.status)) {
                                                e.next = 21;
                                                break
                                            }
                                            return N.a.hide(), e.next = 21, Object(I.a)((function(e, n) {
                                                return {
                                                    title: a.a.createElement(u.a, {
                                                        i18nKey: "purchase.product.paid.apply.support.alert.desc",
                                                        values: {
                                                            supportProductName: h.d[t.subscriptionOrders.productId]
                                                        }
                                                    }),
                                                    onConfirm: n
                                                }
                                            }));
                                        case 21:
                                            return s = [], t.optionProductOrders.forEach((function(e) {
                                                e.type === l.c.CANCEL && s.push((function() {
                                                    return l.g.deleteOptionProducts(e.subscriptionId, e.optionProductId)
                                                }))
                                            })), s.push((function() {
                                                return l.g.paidConversion(t.subscriptionOrders.subscriptionId, t.subscriptionOrders.productId, t.subscriptionOrders.plan)
                                            })), t.optionProductOrders.forEach((function(e) {
                                                var n = e.type;
                                                n === l.c.APPLY && s.push((function() {
                                                    var n;
                                                    return l.g.applyOptionProduct(t.subscriptionOrders.subscriptionId, e.optionProductId, e.subOptionId, l.e.MONTHLY, null === (n = e.itemCount) || void 0 === n ? void 0 : n.toString())
                                                })), n === l.c.START_PAID_SERVICE && s.push((function() {
                                                    return l.g.paidConversionOptionProduct(e.subscriptionId, e.optionProductId, e.subOptionId, l.e.MONTHLY)
                                                }))
                                            })), e.next = 27, _.a.serial(s);
                                        case 27:
                                            return e.next = 29, Object(I.c)((function(e) {
                                                return {
                                                    type: "confirm",
                                                    title: d("purchase.products.inuse.swtchPaidRes.alert.immedSuccess"),
                                                    onConfirm: e
                                                }
                                            }));
                                        case 29:
                                            return e.next = 31, n(!0);
                                        case 31:
                                            e.next = 59;
                                            break;
                                        case 33:
                                            if ("RESERVATION" !== T) {
                                                e.next = 47;
                                                break
                                            }
                                            return e.next = 36, Object(I.c)((function(e, t) {
                                                return {
                                                    title: d("purchase.products.inuse.swtchPaidRes.alert.changeRes"),
                                                    onConfirm: e,
                                                    onCancel: t
                                                }
                                            }));
                                        case 36:
                                            return (p = []).push((function() {
                                                return l.g.changeSubscriptionOrders(t.subscriptionOrders.subscriptionId, k.DateTime.fromFormat(m, be).toFormat("yyyy-MM-dd"))
                                            })), t.optionProductOrders.forEach((function(e) {
                                                p.push((function() {
                                                    return l.g.changeOptionProductOrders(e.optionProductId, k.DateTime.fromFormat(m, be).toFormat("yyyy-MM-dd"))
                                                }))
                                            })), e.next = 41, _.a.serial(p);
                                        case 41:
                                            return e.next = 43, Object(I.a)((function(e) {
                                                return {
                                                    type: "confirm",
                                                    title: d("purchase.products.inuse.swtchPaidRes.alert.changeRes.Success"),
                                                    onConfirm: e
                                                }
                                            }));
                                        case 43:
                                            return e.next = 45, n(!0);
                                        case 45:
                                            e.next = 59;
                                            break;
                                        case 47:
                                            if ("CANCEL" !== T) {
                                                e.next = 59;
                                                break
                                            }
                                            return e.next = 50, Object(I.c)((function(e, t) {
                                                return {
                                                    title: d("purchase.products.inuse.swtchPaidRes.alert.cancelRes"),
                                                    onConfirm: e,
                                                    onCancel: t
                                                }
                                            }));
                                        case 50:
                                            return f = [], t.optionProductOrders.forEach((function(e) {
                                                f.push((function() {
                                                    return l.g.deleteOptionProductOrders(e.optionProductId)
                                                }))
                                            })), f.push((function() {
                                                return l.g.deleteSubscriptionOrders(t.subscriptionOrders.subscriptionId)
                                            })), e.next = 55, _.a.serial(f);
                                        case 55:
                                            return e.next = 57, Object(I.a)((function(e) {
                                                return {
                                                    type: "confirm",
                                                    title: d("purchase.products.inuse.swtchPaidRes.alert.cancelRes.Sucess"),
                                                    onConfirm: e
                                                }
                                            }));
                                        case 57:
                                            return e.next = 59, n(!0);
                                        case 59:
                                            e.next = 66;
                                            break;
                                        case 61:
                                            if (e.prev = 61, e.t0 = e.catch(0), Object(I.d)(e.t0)) {
                                                e.next = 66;
                                                break
                                            }
                                            return e.next = 66, Object(I.a)((function(e, t) {
                                                return {
                                                    title: d("common.exception.tit"),
                                                    description: d("common.exception.desc"),
                                                    onConfirm: t
                                                }
                                            }));
                                        case 66:
                                            return e.prev = 66, N.a.hide(), e.finish(66);
                                        case 69:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e, null, [
                                    [0, 61, 66, 69]
                                ])
                            })))
                        }
                    })), a.a.createElement("button", {
                        type: "button",
                        className: "btn_close",
                        onClick: function() {
                            return n()
                        }
                    }, d("common.close"))))
                };

            function ve(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, c, u = [],
                            i = !0,
                            l = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = o.call(n)).done) && (u.push(r.value), u.length !== t); i = !0);
                        } catch (e) {
                            l = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (l) throw a
                            }
                        }
                        return u
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return _e(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? _e(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function _e(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            t.a = function(e) {
                var t = e.title,
                    n = e.data,
                    y = e.subscriptions,
                    v = e.products,
                    _ = e.optionProductOrders,
                    I = e.onRefresh,
                    N = e.isPartnerClient,
                    O = void 0 !== N && N,
                    h = e.notFinishedDomainOwnershipCheck,
                    g = void 0 !== h && h,
                    T = Object(c.a)().t,
                    C = Object(i.h)(),
                    A = Object(p.b)(),
                    R = ve(Object(r.useState)(), 2),
                    S = R[0],
                    P = R[1],
                    D = ve(Object(r.useState)(), 2),
                    w = D[0],
                    j = D[1],
                    M = ve(Object(r.useState)(), 2),
                    k = M[0],
                    L = M[1],
                    G = Object(r.useContext)(E.a).openTermsAgreeLayer;
                return Object(r.useEffect)((function() {
                    (y.some((function(e) {
                        return e.status === l.f.BEFORE_CUSTOMER_AGREE
                    })) || n.some((function(e) {
                        return e.optionProducts.some((function(e) {
                            return "BEFORE_CUSTOMER_AGREE" === e.status
                        }))
                    }))) && G()
                }), [y]), 0 === n.length ? a.a.createElement(a.a.Fragment, null, a.a.createElement("div", {
                    className: "sub_header"
                }, a.a.createElement("h4", {
                    className: "sub_title"
                }, a.a.createElement(u.a, {
                    i18nKey: "usagestatus.product.num",
                    components: [a.a.createElement("span", {
                        className: "cnt"
                    })],
                    values: {
                        N: 0
                    }
                }))), a.a.createElement("div", {
                    className: "lwds_empty_nofunc"
                }, a.a.createElement("strong", {
                    className: "lwds_empty_title"
                }, T("main.plan.info.none")), a.a.createElement("p", {
                    className: "lwds_empty_desc"
                }, T("purchase.products.finish.desc")), a.a.createElement("i", {
                    className: "lwds_icon_nofunc"
                }), a.a.createElement(o.b, {
                    className: "lwds_empty_link",
                    onClick: function() {
                        return C.push("/billing/apply-product")
                    }
                }, T("usagestatus.product.zero.btn")))) : a.a.createElement(a.a.Fragment, null, a.a.createElement("div", {
                    className: "sub_header"
                }, a.a.createElement("h4", {
                    className: "sub_title"
                }, t || a.a.createElement(u.a, {
                    i18nKey: "usagestatus.product.num",
                    components: [a.a.createElement("span", {
                        className: "cnt"
                    })],
                    values: {
                        N: n.length
                    }
                })), !t && O && a.a.createElement("p", {
                    className: "desc"
                }, a.a.createElement(u.a, {
                    i18nKey: "purchase.products.partner.title",
                    components: [a.a.createElement(o.b, {
                        className: "link",
                        onClick: Object(f.a)((function() {
                            A.open("".concat(d.a.NCP_CLOUD_URL, "/mypage/manage/partner"))
                        }))
                    })]
                }))), a.a.createElement("ul", {
                    className: "product_inuse"
                }, n.sort((function(e, t) {
                    var n, r;
                    return (null !== (n = s.b[Object(b.a)(e.productId)]) && void 0 !== n ? n : -1) - (null !== (r = s.b[Object(b.a)(t.productId)]) && void 0 !== r ? r : 0)
                })).map((function(e) {
                    return a.a.createElement(ue, {
                        key: e.productId,
                        isPartnerClient: O,
                        notFinishedDomainOwnershipCheck: g,
                        productId: e.productId,
                        products: v,
                        subscriptions: y,
                        subscription: y.find((function(t) {
                            return t.productId === e.productId
                        })),
                        renewal: e.renewal,
                        subscriptionOrders: e.subscriptionOrders,
                        apporvalTrialEnd: y.some((function(e) {
                            return e.productId === m.b.approvalTrial.productId && e.status === l.f.SUSPENDED_TRIALEND
                        })),
                        optionProducts: e.optionProducts,
                        onSwitchPaidReservation: function(e) {
                            P(Object.assign(Object.assign({}, e), {
                                optionProductOrders: _.filter((function(t) {
                                    return t.subscriptionId === e.subscription.subscriptionId
                                }))
                            }))
                        },
                        onCompleteRenewal: j,
                        onDelete: L,
                        onRefresh: I
                    })
                }))), S && a.a.createElement(ye, {
                    data: S,
                    onClose: function(e) {
                        P(void 0), e && I(!0)
                    }
                }), w && a.a.createElement(ie, {
                    data: w,
                    onClose: function() {
                        return j(void 0)
                    }
                }), k && a.a.createElement(x, {
                    data: k,
                    onClose: function(e) {
                        L(void 0), e && I(!0)
                    }
                }))
            }
        },
        2282: function(e, t, n) {
            "use strict";
            var r = n(0),
                a = n.n(r),
                o = n(214),
                c = n(139),
                u = n(1692),
                i = n(31),
                l = n(52),
                s = n(78),
                d = n(37),
                p = n(69),
                m = n(215),
                f = n(1694),
                b = n(29),
                E = n(1752),
                y = n(44),
                v = n(6),
                _ = n(175),
                I = n(84),
                N = n(4),
                O = n(1707),
                h = n(1747),
                g = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function c(e) {
                            try {
                                i(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function u(e) {
                            try {
                                i(r.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, u)
                        }
                        i((r = r.apply(e, t || [])).next())
                    }))
                },
                T = function(e) {
                    return g(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                        var n;
                        return regeneratorRuntime.wrap((function(t) {
                            for (;;) switch (t.prev = t.next) {
                                case 0:
                                    return t.next = 2, p.g.getSubscriptions([p.f.ACTIVE]);
                                case 2:
                                    return n = t.sent.data.subscriptions, t.next = 5, Object(y.c)((function(t) {
                                        return {
                                            type: "confirm",
                                            title: a.a.createElement(u.a, {
                                                i18nKey: "usagestatus.product.cancellation.layer.done.title2"
                                            }),
                                            description: a.a.createElement(a.a.Fragment, null, a.a.createElement(u.a, {
                                                i18nKey: "usagestatus.product.cancellation.layer.done.desc2",
                                                values: {
                                                    productName: e
                                                }
                                            }), a.a.createElement("br", null), (0 === n.length || 1 === n.length && n.some((function(e) {
                                                var t = e.productId;
                                                return [N.e.ROGER, N.e.NOTE_AI].includes(Object(N.i)(t))
                                            }))) && a.a.createElement(u.a, {
                                                i18nKey: "usagestatus.product.cancellation.layer.done.desc3"
                                            })),
                                            onConfirm: t
                                        }
                                    }));
                                case 5:
                                case "end":
                                    return t.stop()
                            }
                        }), t)
                    })))
                };

            function C(e) {
                return (C = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function A(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != C(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != C(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == C(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function R(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, c, u = [],
                            i = !0,
                            l = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = o.call(n)).done) && (u.push(r.value), u.length !== t); i = !0);
                        } catch (e) {
                            l = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (l) throw a
                            }
                        }
                        return u
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return S(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? S(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function S(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var P = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function c(e) {
                            try {
                                i(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function u(e) {
                            try {
                                i(r.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, u)
                        }
                        i((r = r.apply(e, t || [])).next())
                    }))
                },
                D = v.a.GUIDE_DOCS_URL,
                w = v.a.SUPPORT_URL,
                x = function(e) {
                    var t = e.data,
                        n = e.onClose,
                        i = Object(c.a)().t,
                        s = t.productGroupId,
                        v = t.subscription,
                        g = t.optionProducts,
                        C = t.subscriptionOrders,
                        S = R(Object(r.useState)(!1), 2),
                        x = S[0],
                        j = S[1],
                        M = Object(I.b)(),
                        k = [p.e.TRIAL, p.e.TRIAL_LICENSE].includes(null == v ? void 0 : v.plan) || (null == g ? void 0 : g.some((function(e) {
                            return [p.e.TRIAL, p.e.TRIAL_LICENSE].includes(e.plan)
                        }))),
                        L = [p.e.MONTHLY, p.e.MONTHLY_LICENSE, p.e.ANNUAL, p.e.ANNUAL_LICENSE].includes(null == v ? void 0 : v.plan) || (null == g ? void 0 : g.some((function(e) {
                            return [p.e.MONTHLY, p.e.MONTHLY_LICENSE, p.e.ANNUAL, p.e.ANNUAL_LICENSE].includes(e.plan)
                        })));
                    return a.a.createElement(f.a, null, a.a.createElement(m.a, {
                        className: "ly_common ly_product_plan"
                    }, a.a.createElement("h3", {
                        className: "tit"
                    }, i("usagestatus.product.cancellation.layer.confirm.title")), a.a.createElement("div", {
                        className: "scroller"
                    }, a.a.createElement("div", {
                        className: "summary_box"
                    }, a.a.createElement("dl", null, a.a.createElement("dt", {
                        className: "title"
                    }, i("usagestatus.product.cancellation.layer.confirm.products")), a.a.createElement("dd", {
                        className: "value"
                    }, a.a.createElement("strong", null, v && "".concat(O.d[v.productId], " ").concat(O.b[v.productId], " ").concat([p.e.TRIAL, p.e.TRIAL_LICENSE].includes(v.plan) ? " ".concat(i("usagestatus.product.trial.jp")) : ""), v && g && g.length > 0 && ", ", g && g.length > 0 && "".concat(g.map((function(e) {
                        return "".concat(O.a[e.subOptionId], " ").concat(Object(N.n)(e.optionProductId) ? " ".concat(Object(O.f)(e.subOptionId)) : [p.e.TRIAL, p.e.TRIAL_LICENSE].includes(e.plan) ? " ".concat(i("usagestatus.product.trial.jp")) : "")
                    })).join(", ")))))), s === N.e.WORKS && a.a.createElement("p", {
                        className: "desc"
                    }, i("purchase.product.termination.guide")), L && a.a.createElement("p", {
                        className: "desc"
                    }, i("usagestatus.product.cancellation.layer.confirm.desc.memberLimit")), L && a.a.createElement("p", {
                        className: "desc"
                    }, i("all_paid.withdrawl.guide")), !L && k && a.a.createElement("p", {
                        className: "desc"
                    }, i("usagestatus.product.cancellation.layer.confirm.desc.Trial")), a.a.createElement("p", {
                        className: "desc"
                    }, a.a.createElement(u.a, {
                        i18nKey: "usagestatus.product.cancellation.layer.confirm.desc.dataReset",
                        components: [a.a.createElement(o.b, {
                            className: "link",
                            onClick: Object(d.a)((function() {
                                M.open(b.a.ENT_LINE_JAPAN ? "".concat(w, "/adminInquiry") : b.a.ENT_LINE_TAIWAN ? "https://tw-support.worksmobile.com/adminInquiry" : "".concat(D, "/adm-blstatus-unsub-hc"))
                            }))
                        })]
                    })), a.a.createElement(o.e, {
                        label: i("usagestatus.product.agree"),
                        checked: x,
                        onChange: function(e) {
                            return j(e.target.checked)
                        }
                    })), a.a.createElement("div", {
                        className: "btn_box"
                    }, a.a.createElement(o.d, {
                        label: i("common.cancel"),
                        onClick: function() {
                            return n()
                        }
                    }), a.a.createElement(o.d, {
                        label: i("usagestatus.product.btn.cancellation"),
                        type: "outlined",
                        color: "red-border",
                        onClick: function() {
                            return P(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var t, r, o, c, s, d;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (e.prev = 0, !C || "ADD_LICENSE" !== C.type) {
                                                e.next = 5;
                                                break
                                            }
                                            return o = null !== (t = C.productId) && void 0 !== t ? t : null == v ? void 0 : v.productId, e.next = 5, Object(y.c)((function(e, t) {
                                                return {
                                                    type: "alert",
                                                    title: i("reserved.product.delete.alert.title", {
                                                        ProductName: O.d[o]
                                                    }),
                                                    description: i("reserved.product.delete.alert.desc"),
                                                    onConfirm: t
                                                }
                                            }));
                                        case 5:
                                            if (!C || "START_PAID_SERVICE" !== C.type) {
                                                e.next = 9;
                                                break
                                            }
                                            return c = null !== (r = C.productId) && void 0 !== r ? r : null == v ? void 0 : v.productId, e.next = 9, Object(y.c)((function(e, t) {
                                                return {
                                                    type: "alert",
                                                    title: i("usagestatus.product.cancellation.layer.fail.title", {
                                                        productName: O.d[c]
                                                    }),
                                                    description: i("usagestatus.product.cancellation.layer.fail.desc.reservedConversion"),
                                                    onConfirm: t
                                                }
                                            }));
                                        case 9:
                                            return _.a.show(), s = [], null == g || g.forEach((function(e) {
                                                return P(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                                    return regeneratorRuntime.wrap((function(t) {
                                                        for (;;) switch (t.prev = t.next) {
                                                            case 0:
                                                                s.push((function() {
                                                                    return t = e.subscriptionId, n = e.optionProductId, r = e.subOptionId, P(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                                                        var o, c, s, d;
                                                                        return regeneratorRuntime.wrap((function(e) {
                                                                            for (;;) switch (e.prev = e.next) {
                                                                                case 0:
                                                                                    return e.next = 2, Object(l.e)(t, n, null, "CANCEL");
                                                                                case 2:
                                                                                    if (e.sent) {
                                                                                        e.next = 7;
                                                                                        break
                                                                                    }
                                                                                    return A(o = {}, N.d.DRIVE, r && Object(h.d)(r) ? i("gsaas.option.drivePlus") : i("pay.option.drive.lbl")), A(o, N.d.SHARED_STORAGE, i("pay.option.shared-storage.lbl")), A(o, N.d.BUSINESS_CONTACT, i("pay.option.contact.lbl")), s = o, A(c = {}, N.d.DRIVE, "usagestatus.product.cancellation.layer.fail.desc.overquota"), A(c, N.d.SHARED_STORAGE, "usagestatus.product.cancellation.layer.fail.desc.overquota"), A(c, N.d.BUSINESS_CONTACT, "usagestatus.product.cancellation.layer.fail.desc.overquota2"), d = c, e.abrupt("return", Object(y.a)((function(e, t) {
                                                                                        return {
                                                                                            title: i("usagestatus.product.cancellation.layer.fail.title", {
                                                                                                productName: s[n] || ""
                                                                                            }),
                                                                                            description: d[n] ? a.a.createElement(u.a, {
                                                                                                i18nKey: d[n]
                                                                                            }) : null,
                                                                                            onConfirm: t
                                                                                        }
                                                                                    })));
                                                                                case 7:
                                                                                case "end":
                                                                                    return e.stop()
                                                                            }
                                                                        }), e)
                                                                    })));
                                                                    var t, n, r
                                                                }));
                                                            case 1:
                                                            case "end":
                                                                return t.stop()
                                                        }
                                                    }), t)
                                                })))
                                            })), g && g.length > 0 && (g.filter((function(e) {
                                                var t = e.optionProductId;
                                                return Object(N.n)(t)
                                            })).forEach((function(e) {
                                                s.push((function() {
                                                    return p.g.deleteOptionProducts(e.subscriptionId, e.optionProductId)
                                                }))
                                            })), g.filter((function(e) {
                                                var t = e.optionProductId;
                                                return !Object(N.n)(t)
                                            })).forEach((function(e) {
                                                s.push((function() {
                                                    return p.g.deleteOptionProducts(e.subscriptionId, e.optionProductId)
                                                }))
                                            }))), v && s.push((function() {
                                                return p.g.deleteSubscriptions(v.subscriptionId)
                                            })), e.next = 16, E.a.serial(s);
                                        case 16:
                                            return d = ((null == v ? void 0 : v.productId) ? "".concat(O.d[null == v ? void 0 : v.productId]) : "") + ((null == v ? void 0 : v.productId) && g && g.length > 0 ? ", " : "") + (g && g.length > 0 ? "".concat(g.map((function(e) {
                                                return O.a[e.subOptionId]
                                            })).join(", ")) : ""), e.next = 19, T(d);
                                        case 19:
                                            return e.next = 21, n(!0);
                                        case 21:
                                            e.next = 28;
                                            break;
                                        case 23:
                                            if (e.prev = 23, e.t0 = e.catch(0), Object(y.d)(e.t0)) {
                                                e.next = 28;
                                                break
                                            }
                                            return e.next = 28, Object(y.a)((function(e, t) {
                                                return {
                                                    title: i("common.exception.tit"),
                                                    description: i("common.exception.desc"),
                                                    onConfirm: function() {
                                                        n(), t()
                                                    }
                                                }
                                            }));
                                        case 28:
                                            return e.prev = 28, _.a.hide(), e.finish(28);
                                        case 31:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e, null, [
                                    [0, 23, 28, 31]
                                ])
                            })))
                        },
                        onKeyPress: function(e) {
                            e.preventDefault()
                        },
                        disabled: !x
                    })), a.a.createElement("button", {
                        type: "button",
                        className: "btn_close",
                        onClick: function() {
                            return n()
                        }
                    }, i("common.close"))))
                },
                j = n(21),
                M = n.n(j),
                k = n(7),
                L = n.n(k),
                G = n(140),
                F = n(15),
                Y = n(1944),
                U = n(2195),
                V = n(1781),
                H = n(1704),
                K = n(2276);

            function B(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, c, u = [],
                            i = !0,
                            l = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = o.call(n)).done) && (u.push(r.value), u.length !== t); i = !0);
                        } catch (e) {
                            l = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (l) throw a
                            }
                        }
                        return u
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return W(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? W(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function W(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var $ = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function c(e) {
                            try {
                                i(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function u(e) {
                            try {
                                i(r.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, u)
                        }
                        i((r = r.apply(e, t || [])).next())
                    }))
                },
                q = function(e) {
                    var t = e.data,
                        n = e.onDelete,
                        u = e.onClose,
                        i = t.subscription,
                        l = t.optionProducts,
                        s = Object(c.a)().t,
                        m = B(Object(r.useState)(), 2),
                        f = m[0],
                        b = m[1],
                        E = B(Object(r.useState)([]), 2),
                        y = E[0],
                        v = E[1],
                        _ = B(Object(r.useState)(null), 2),
                        I = _[0],
                        h = _[1];
                    if (Object(r.useEffect)((function() {
                            v(f && l ? null == l ? void 0 : l.map((function(e) {
                                return e.optionProductId
                            })) : [])
                        }), [f, l]), !i) return null;
                    var g = new N.b(null == i ? void 0 : i.productId);
                    return a.a.createElement("div", {
                        className: "options"
                    }, a.a.createElement("dl", {
                        className: "option_item"
                    }, a.a.createElement("dt", {
                        className: "option_name"
                    }, s("usagestatus.product.renewal.plan")), a.a.createElement("dd", null, a.a.createElement("div", {
                        className: "prod_name"
                    }, a.a.createElement(o.e, {
                        label: O.b[g.productId],
                        checked: (null == f ? void 0 : f.productId) === g.productId,
                        onChange: function(e) {
                            var t = e.target.checked;
                            b(t ? i : void 0)
                        }
                    })), a.a.createElement("div", {
                        className: "info"
                    }, a.a.createElement("span", {
                        className: "text_cover"
                    }, "".concat(G.DateTime.fromFormat(i.planStartDate, "yyyy-MM-dd").toFormat("yyyy.MM.dd"), " ~ ").concat((null == i ? void 0 : i.planEndDate) ? G.DateTime.fromFormat(i.planEndDate, "yyyy-MM-dd").toFormat("yyyy.MM.dd") : "")), ![p.e.FREE, p.e.FREE_LICENSE].includes(i.plan) && a.a.createElement("span", {
                        className: "text_cover"
                    }, [p.e.MONTHLY, p.e.MONTHLY_LICENSE].includes(i.plan) ? s("monthly.table.contract.monthly") : [p.e.ANNUAL, p.e.ANNUAL_LICENSE].includes(i.plan) ? s("monthly.table.contract.annual") : s("usagestatus.product.trial.jp")))), l && l.filter((function(e) {
                        var t = e.optionProductId;
                        return N.d.TRANSITION_TIME_ADD_TYPE1_ONCE !== t
                    })).length > 0 && a.a.createElement(a.a.Fragment, null, a.a.createElement("dt", {
                        className: "option_name"
                    }, s("usagestatus.product.renewal.option")), l.filter((function(e) {
                        var t = e.optionProductId;
                        return N.d.TRANSITION_TIME_ADD_TYPE1_ONCE !== t
                    })).map((function(e) {
                        return a.a.createElement("dd", {
                            key: e.subOptionId
                        }, a.a.createElement("div", {
                            className: "prod_name"
                        }, a.a.createElement(o.e, {
                            label: "".concat(O.a[e.subOptionId], " ").concat(Object(N.n)(e.optionProductId) ? Object(O.f)(e.subOptionId) : ""),
                            checked: y.includes(e.optionProductId),
                            onChange: function(t) {
                                var n = t.target.checked;
                                v((function(t) {
                                    return n && !t.includes(e.optionProductId) ? t.concat(e.optionProductId) : !n && t.includes(e.optionProductId) ? t.filter((function(t) {
                                        return t !== e.optionProductId
                                    })) : t
                                }))
                            },
                            disabled: void 0 !== f
                        })), a.a.createElement("div", {
                            className: "info"
                        }, (null == e ? void 0 : e.planStartDate) && a.a.createElement(a.a.Fragment, null, a.a.createElement("span", {
                            className: "text_cover"
                        }, "".concat(e.planStartDate && G.DateTime.fromFormat(e.planStartDate, "yyyy-MM-dd").toFormat("yyyy.MM.dd"), " ~ ").concat(e.planEndDate && G.DateTime.fromFormat(e.planEndDate, "yyyy-MM-dd").toFormat("yyyy.MM.dd"))), "TRIAL" === e.plan && a.a.createElement("span", {
                            className: "text_cover"
                        }, s("usagestatus.product.trial.jp")))))
                    })))), ![p.e.FREE, p.e.TRIAL, p.e.FREE_LICENSE, p.e.TRIAL_LICENSE].includes(i.plan) && a.a.createElement("ul", {
                        className: "lw_note_list"
                    }, [p.e.ANNUAL, p.e.ANNUAL_LICENSE].includes(i.plan) && a.a.createElement(a.a.Fragment, null, a.a.createElement("li", null, s("usagestatus.product.desc.penalty"), " ", a.a.createElement(o.b, {
                        className: "link",
                        onClick: Object(d.a)((function() {
                            return $(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var t;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.next = 2, p.g.getPenalty(i.subscriptionId);
                                        case 2:
                                            t = e.sent, h(t);
                                        case 4:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        }))
                    }, " ".concat(s("usagestatus.product.penalty.title")))), a.a.createElement("li", null, s("usagestatus.product.desc.reapplyblock"))), l && (null == l ? void 0 : l.length) > 0 && a.a.createElement("li", null, s("usagestatus.product.desc.cancelAll"))), a.a.createElement("div", {
                        className: "btn_cover"
                    }, a.a.createElement(o.d, {
                        label: s("common.cancel"),
                        onClick: function() {
                            return u()
                        }
                    }), a.a.createElement(o.d, {
                        label: s("usagestatus.product.btn.cancellation"),
                        type: "outlined",
                        color: "red-border",
                        onClick: function() {
                            return $(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            n({
                                                subscription: f,
                                                optionProducts: null == l ? void 0 : l.filter((function(e) {
                                                    return y.includes(e.optionProductId)
                                                }))
                                            });
                                        case 1:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        },
                        disabled: !f && 0 === y.length
                    })), I && a.a.createElement(K.a, {
                        data: I,
                        onClose: function() {
                            return h(null)
                        }
                    }))
                },
                Z = n(1736),
                X = n(2297),
                J = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function c(e) {
                            try {
                                i(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function u(e) {
                            try {
                                i(r.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, u)
                        }
                        i((r = r.apply(e, t || [])).next())
                    }))
                },
                z = function(e) {
                    var t = e.subscription,
                        n = e.optionProducts,
                        u = Object(c.a)().t,
                        i = Object(F.e)().data.partnership,
                        l = Object(r.useContext)(Y.a).checkSuspendedOverDue,
                        s = null == n ? void 0 : n.some((function(e) {
                            return Object(Z.b)(e.optionProductId) || Object(N.k)(e.optionProductId)
                        }));
                    return a.a.createElement("div", {
                        className: "options"
                    }, a.a.createElement("dl", {
                        className: M()("option_item", {
                            prod_name_extended: s
                        })
                    }, (null == t ? void 0 : t.productId) && a.a.createElement(a.a.Fragment, null, a.a.createElement("dt", {
                        className: "option_name"
                    }, u("usagestatus.product.renewal.plan")), a.a.createElement("dd", null, a.a.createElement("div", {
                        className: "prod_name"
                    }, O.b[null == t ? void 0 : t.productId]), a.a.createElement("div", {
                        className: "info"
                    }, a.a.createElement("span", {
                        className: "text_cover"
                    }, "".concat(G.DateTime.fromFormat(null == t ? void 0 : t.planStartDate, "yyyy-MM-dd").toFormat("yyyy.MM.dd"), " ~ ").concat((null == t ? void 0 : t.planEndDate) ? G.DateTime.fromFormat(null == t ? void 0 : t.planEndDate, "yyyy-MM-dd").toFormat("yyyy.MM.dd") : "")), ![p.e.FREE, p.e.FREE_LICENSE].includes(t.plan) && a.a.createElement("span", {
                        className: "text_cover"
                    }, [p.e.MONTHLY, p.e.MONTHLY_LICENSE].includes(t.plan) ? u("monthly.table.contract.monthly") : [p.e.ANNUAL, p.e.ANNUAL_LICENSE].includes(t.plan) ? u("monthly.table.contract.annual") : [p.e.ANNUAL_PREPAY, p.e.ANNUAL_PREPAY_LICENSE].includes(t.plan) ? u("pay.word.contract.annualprepaid") : u("usagestatus.product.trial.jp"))))), n && n.length > 0 && a.a.createElement(a.a.Fragment, null, a.a.createElement("dt", {
                        className: "option_name"
                    }, u("usagestatus.product.renewal.option")), n.map((function(e) {
                        var n, r;
                        return a.a.createElement("dd", {
                            key: e.subOptionId
                        }, a.a.createElement("div", {
                            className: "prod_name"
                        }, O.a[e.subOptionId], e.optionProductId === N.d.SHARED_STORAGE && " ".concat(Object(O.h)(e.subOptionId)), e.optionProductId === N.d.BUSINESS_CONTACT && " ".concat(Object(O.e)(e.subOptionId)), (Object(Z.b)(e.optionProductId) || Object(N.k)(e.optionProductId)) && e.itemCount && ", ".concat(u("ainote.option.count.variable", {
                            n: Object(H.a)(Object(Z.b)(e.optionProductId) ? (r = e.optionProductId, N.d.TRANSITION_TIME_ADD_TYPE1_MONTHLY !== r || e.lastUsage ? e.itemCount : null === (n = e.optionProductRenewal) || void 0 === n ? void 0 : n.itemCount) : e.itemCount)
                        })), N.d.TRANSITION_TIME_ADD_TYPE1_MONTHLY === e.optionProductId && p.e.ANNUAL === e.plan && a.a.createElement(o.c, null, a.a.createElement(o.c.Message, null, u("monthly.note.renewal.guide"))), !i && ((null == t ? void 0 : t.status) !== p.f.SUSPENDED_TRIALEND && Object(N.k)(e.optionProductId) || N.d.TRANSITION_TIME_ADD_TYPE1_ONCE === e.optionProductId) && a.a.createElement("a", {
                            href: "#",
                            className: "btn_point_link",
                            onClick: Object(d.a)((function() {
                                ! function(e) {
                                    J(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                        return regeneratorRuntime.wrap((function(t) {
                                            for (;;) switch (t.prev = t.next) {
                                                case 0:
                                                    return t.next = 2, l();
                                                case 2:
                                                    t.sent && X.a.open({
                                                        optionProduct: e,
                                                        onClose: function(e) {
                                                            X.a.close(), e && window.location.reload()
                                                        }
                                                    });
                                                case 4:
                                                case "end":
                                                    return t.stop()
                                            }
                                        }), t)
                                    })))
                                }(e)
                            }))
                        }, u("option.product.add.btn"))), a.a.createElement("div", {
                            className: "info"
                        }, a.a.createElement(a.a.Fragment, null, !Object(Z.c)(e.optionProductId) && (null == e ? void 0 : e.planStartDate) && a.a.createElement("span", {
                            className: "text_cover"
                        }, "".concat((null == e ? void 0 : e.planStartDate) && G.DateTime.fromFormat(null == e ? void 0 : e.planStartDate, "yyyy-MM-dd").toFormat("yyyy.MM.dd"), " ~ ").concat((null == e ? void 0 : e.planEndDate) && G.DateTime.fromFormat(null == e ? void 0 : e.planEndDate, "yyyy-MM-dd").toFormat("yyyy.MM.dd"))), [p.e.TRIAL, p.e.TRIAL_LICENSE].includes(e.plan) && a.a.createElement("span", {
                            className: "text_cover"
                        }, u("usagestatus.product.trial.jp")))))
                    })))))
                },
                Q = n(1744);

            function ee(e) {
                return (ee = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function te(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, c, u = [],
                            i = !0,
                            l = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = o.call(n)).done) && (u.push(r.value), u.length !== t); i = !0);
                        } catch (e) {
                            l = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (l) throw a
                            }
                        }
                        return u
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return ne(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ne(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function ne(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }

            function re(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != ee(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != ee(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == ee(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var ae = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function c(e) {
                            try {
                                i(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function u(e) {
                            try {
                                i(r.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, u)
                        }
                        i((r = r.apply(e, t || [])).next())
                    }))
                },
                oe = function(e, t) {
                    return [p.e.ANNUAL, p.e.ANNUAL_LICENSE].includes(t) ? function(e) {
                        var t = G.DateTime.fromFormat(e, "yyyy-MM-dd");
                        return {
                            startDate: t.plus({
                                days: 1
                            }),
                            endDate: t.plus({
                                years: 1
                            })
                        }
                    }(e) : function(e) {
                        var t = G.DateTime.fromFormat(e, "yyyy-MM-dd");
                        return {
                            startDate: t.plus({
                                days: 1
                            }),
                            endDate: t.plus({
                                days: 1
                            }).endOf("month")
                        }
                    }(e)
                },
                ce = function(e) {
                    var t, n, i = e.products,
                        l = e.optionProductDetails,
                        d = e.productId,
                        m = e.subscription,
                        f = e.optionProducts,
                        b = e.renewal,
                        E = e.optionProductRenewals,
                        v = e.onCheckedContractEnd,
                        I = e.onClose,
                        h = e.onCompleteRenewal,
                        g = Object(c.a)().t,
                        T = null == f ? void 0 : f.filter((function(e) {
                            var t = e.optionProductId;
                            return N.d.TRANSITION_TIME_ADD_TYPE1_ONCE !== t
                        })),
                        C = {
                            sameCondition: "STAY" === (null == b ? void 0 : b.option) && (null == E ? void 0 : E.every((function(e) {
                                return "STAY" === e.option
                            }))) || !("CANCEL" === (null == b ? void 0 : b.option) || (null == b ? void 0 : b.productId) !== d || b.plan !== (null == m ? void 0 : m.plan) || !E) && (null == E ? void 0 : E.every((function(e) {
                                var t = e.option,
                                    n = e.optionProductId,
                                    r = e.subOptionId;
                                return "STAY" === t && (null == T ? void 0 : T.some((function(e) {
                                    var t = e.optionProductId,
                                        a = e.subOptionId;
                                    return t === n && a === r
                                })))
                            }))),
                            checkedContractEnd: "CANCEL" === (null == b ? void 0 : b.option),
                            selectedPlan: null !== (n = null !== (t = null == b ? void 0 : b.productId) && void 0 !== t ? t : null == m ? void 0 : m.productId) && void 0 !== n ? n : d,
                            selectedPricePlan: (null == b ? void 0 : b.plan) && null !== (null == b ? void 0 : b.plan) ? null == b ? void 0 : b.plan : (null == m ? void 0 : m.plan) ? null == m ? void 0 : m.plan : Object(N.o)(d) ? p.e.MONTHLY_LICENSE : p.e.MONTHLY,
                            licenseCount: (null == b ? void 0 : b.licenseCount) ? b.licenseCount : (null == m ? void 0 : m.licenseCount) ? null == m ? void 0 : m.licenseCount : 1,
                            selectedOptions: T ? T.reduce((function(e, t) {
                                var n = null == E ? void 0 : E.find((function(e) {
                                    return e.optionProductId === t.optionProductId
                                }));
                                return Object.assign(Object.assign({}, e), re({}, t.optionProductId, "CHANGE" === (null == n ? void 0 : n.option) && n.subOptionId || t.subOptionId))
                            }), {}) : {},
                            optionProductsItemCount: null == T ? void 0 : T.reduce((function(e, t) {
                                var n, r;
                                return t.optionProductRenewal.itemCount || t.itemCount ? (e[t.optionProductId] = {
                                    itemCount: null !== (r = null !== (n = t.optionProductRenewal.itemCount) && void 0 !== n ? n : t.itemCount) && void 0 !== r ? r : "0",
                                    disabled: t.optionProductId === N.d.TRANSITION_TIME_ADD_TYPE1_MONTHLY && !t.lastUsage
                                }, e) : e
                            }), {})
                        },
                        A = te(Object(r.useState)(C.sameCondition), 2),
                        R = A[0],
                        S = A[1],
                        P = te(Object(r.useState)(C.checkedContractEnd), 2),
                        D = P[0],
                        w = P[1],
                        x = te(Object(r.useState)(C.selectedPlan), 2),
                        j = x[0],
                        M = x[1],
                        k = te(Object(r.useState)(C.selectedPricePlan), 2),
                        F = k[0],
                        U = k[1],
                        V = te(Object(r.useState)(C.licenseCount), 2),
                        K = V[0],
                        B = V[1],
                        W = te(Object(r.useState)(C.selectedOptions), 2),
                        $ = W[0],
                        q = W[1],
                        X = te(Object(r.useState)((function() {
                            return C.optionProductsItemCount || {}
                        })), 2),
                        J = X[0],
                        z = X[1],
                        ee = Object(r.useContext)(Y.a).checkDomainStatus,
                        ne = C.checkedContractEnd !== D || C.sameCondition !== R || C.selectedPlan !== j || Object.keys($).some((function(e) {
                            return $[e] !== C.selectedOptions[e]
                        })) || C.selectedPricePlan !== F || C.licenseCount !== K || !L.a.isEqual(C.optionProductsItemCount, J);
                    if (!m) return null;
                    var ce = oe(m.planEndDate, null != F ? F : Object(N.o)(d) ? p.e.MONTHLY_LICENSE : p.e.MONTHLY),
                        ue = new N.b(null == m ? void 0 : m.productId),
                        ie = i.filter((function(e) {
                            return e.productGroupId === ue.productGroup.productGroupId
                        })),
                        le = ie.find((function(e) {
                            return e.productId === m.productId
                        })),
                        se = ie.filter((function(e) {
                            return "PAY" === e.productType && le && e.productGrade >= (null == le ? void 0 : le.productGrade)
                        })).map((function(e) {
                            return {
                                id: e.productId,
                                label: O.b[e.productId]
                            }
                        })),
                        de = [p.e.ANNUAL, p.e.ANNUAL_LICENSE].includes(m.plan) ? [{
                            id: Object(s.e)(m.productId) ? p.e.ANNUAL : p.e.ANNUAL_LICENSE,
                            label: g("monthly.table.contract.annual")
                        }, {
                            id: Object(N.o)(d) ? p.e.MONTHLY_LICENSE : p.e.MONTHLY,
                            label: g("monthly.table.contract.monthly")
                        }] : [{
                            id: Object(N.o)(d) ? p.e.MONTHLY_LICENSE : p.e.MONTHLY,
                            label: g("monthly.table.contract.monthly")
                        }, {
                            id: Object(s.e)(m.productId) ? p.e.ANNUAL : p.e.ANNUAL_LICENSE,
                            label: g("monthly.table.contract.annual")
                        }],
                        pe = l.reduce((function(e, t) {
                            return e.some((function(e) {
                                return e.optionProductId === t.optionProductId
                            })) || "USING" !== t.productStatus || e.push(t), e
                        }), []),
                        me = {};
                    pe.forEach((function(e) {
                        me[e.optionProductId] = l.filter((function(e) {
                            return e.productGroupId === ue.productGroup.productGroupId
                        })).filter((function(t) {
                            return t.optionProductId === e.optionProductId
                        })).map((function(e) {
                            var t = e.subOptionId;
                            return {
                                id: t,
                                label: "".concat(O.a[t], " ").concat(Object(O.f)(t))
                            }
                        }))
                    }));
                    var fe = m.plan === p.e.ANNUAL_LICENSE,
                        be = pe.some((function(e) {
                            var t = e.optionProductId;
                            return N.d.TRANSITION_TIME_ADD_TYPE1_MONTHLY === t
                        })),
                        Ee = function(e) {
                            return ae(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            return e || (S(C.sameCondition), w(C.checkedContractEnd), M(C.selectedPlan), U(C.selectedPricePlan), B(C.licenseCount), q(C.selectedOptions)), t.next = 3, v("CANCEL" === (null == e ? void 0 : e.option));
                                        case 3:
                                            return t.next = 5, I(!!e);
                                        case 5:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })))
                        };
                    return a.a.createElement("div", {
                        className: "options set_renew"
                    }, a.a.createElement(o.e, {
                        label: g("usagestatus.product.renewal.sameCondition"),
                        checked: R,
                        disabled: D,
                        onChange: function(e) {
                            var t = e.target.checked;
                            S(t), t && (w(!1), v(!1), M(null == m ? void 0 : m.productId), U(null == m ? void 0 : m.plan), z((null == T ? void 0 : T.reduce((function(e, t) {
                                var n;
                                return t.itemCount ? (e[t.optionProductId] = {
                                    itemCount: null !== (n = t.itemCount) && void 0 !== n ? n : "0",
                                    disabled: t.optionProductId === N.d.TRANSITION_TIME_ADD_TYPE1_MONTHLY && !t.lastUsage
                                }, e) : e
                            }), {})) || {}))
                        }
                    }), a.a.createElement("dl", {
                        className: "option_item"
                    }, a.a.createElement("dt", {
                        className: "option_name"
                    }, g("usagestatus.product.renewal.plan")), a.a.createElement("dd", null, a.a.createElement("div", {
                        className: "prod_name"
                    }, a.a.createElement(o.p, {
                        options: se,
                        selectedId: j || (null == b ? void 0 : b.productId) || d,
                        onSelect: function(e) {
                            var t = e.id;
                            M(t), t === N.f.WORKS_ADVANCED && ee((function(e) {
                                e || M(j)
                            }))
                        },
                        disabled: R || D || se.length <= 1
                    })), a.a.createElement("div", {
                        className: "info"
                    }, a.a.createElement("span", {
                        className: "text_cover"
                    }, ce.startDate.toFormat("yyyy.MM.dd"), " ~ ", ce.endDate.toFormat("yyyy.MM.dd")), a.a.createElement(o.p, {
                        options: de,
                        selectedId: F || (null == b ? void 0 : b.plan) || (Object(N.o)(d) ? p.e.MONTHLY_LICENSE : p.e.MONTHLY),
                        onSelect: function(e) {
                            U(e.id)
                        },
                        disabled: R || D
                    }), Object(s.e)(d) && a.a.createElement(o.e, {
                        label: g("usagestatus.product.renewal.dontRenew"),
                        checked: D,
                        onChange: function(e) {
                            var t = e.target.checked;
                            w(t), v(t), t && (M(null === (null == b ? void 0 : b.productId) ? (null == m ? void 0 : m.productId) ? m.productId : d : null), U(null === (null == b ? void 0 : b.plan) ? (null == m ? void 0 : m.plan) ? null == m ? void 0 : m.plan : Object(N.o)(d) ? p.e.MONTHLY_LICENSE : p.e.MONTHLY : null))
                        },
                        disabled: R
                    }))), !Object(s.e)(d) && a.a.createElement("dd", null, a.a.createElement("div", {
                        className: "info"
                    }, (Object(N.o)(d) || F === p.e.ANNUAL_LICENSE) && a.a.createElement(a.a.Fragment, null, a.a.createElement("span", {
                        className: "text_cover"
                    }, g("pay.usagestatus.dashboard.lbl.license")), a.a.createElement(o.j, {
                        type: "number",
                        style: {
                            width: "73px"
                        },
                        value: K.toString(),
                        onChange: function(e) {
                            var t = e.target.value || "0";
                            "0" === t || t.includes(".") || (t = t.replace(/^0+/, "")), B(Number(t))
                        },
                        onBlur: function() {
                            return ae(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (!(Number(K) < 1)) {
                                                e.next = 3;
                                                break
                                            }
                                            return e.next = 3, Object(y.a)((function(e, t) {
                                                return {
                                                    title: g("purchase.products.licenseInputAlert.title"),
                                                    description: a.a.createElement(u.a, {
                                                        i18nKey: "license.reduce.input.desc"
                                                    }),
                                                    onConfirm: function() {
                                                        B(1), t()
                                                    }
                                                }
                                            }));
                                        case 3:
                                            if (!(Number(K) > 1e6)) {
                                                e.next = 6;
                                                break
                                            }
                                            return e.next = 6, Object(y.a)((function(e, t) {
                                                return {
                                                    title: g("purchase.products.licenseInputAlert.title"),
                                                    description: g("licenseinput.alert.desc.common", {
                                                        n: Object(H.a)(1e6)
                                                    }),
                                                    onConfirm: function() {
                                                        B(1e6), t()
                                                    }
                                                }
                                            }));
                                        case 6:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        },
                        disabled: R || D
                    })), a.a.createElement(o.e, {
                        label: g("usagestatus.product.renewal.dontRenew"),
                        checked: D,
                        onChange: function(e) {
                            var t = e.target.checked;
                            w(t), v(t), t && (M(null === (null == b ? void 0 : b.productId) ? (null == m ? void 0 : m.productId) ? m.productId : d : null), U(null === (null == b ? void 0 : b.plan) ? (null == m ? void 0 : m.plan) ? null == m ? void 0 : m.plan : Object(N.o)(d) ? p.e.MONTHLY_LICENSE : p.e.MONTHLY : null))
                        },
                        disabled: R
                    }))), pe && pe.length > 0 && a.a.createElement(a.a.Fragment, null, a.a.createElement("dt", {
                        className: "option_name"
                    }, g("usagestatus.product.renewal.option")), pe.map((function(e) {
                        var t, n;
                        return a.a.createElement("dd", {
                            key: "".concat(e.subOptionId, "_option")
                        }, a.a.createElement("div", {
                            className: "prod_name"
                        }, a.a.createElement("div", {
                            className: "lwds_select_cover"
                        }, a.a.createElement(o.p, {
                            options: me[e.optionProductId],
                            selectedId: $[e.optionProductId],
                            onSelect: function(t) {
                                return q((function(n) {
                                    return Object.assign(Object.assign({}, n), re({}, e.optionProductId, t.id))
                                }))
                            },
                            disabled: R || D || me[e.optionProductId].length <= 1 || e.optionProductId === N.d.DRIVE || Object(s.d)(e.optionProductId)
                        }), Object(Z.b)(e.optionProductId) && a.a.createElement(o.c, null, a.a.createElement(o.c.Message, null, g("option.product.renew.tip2"))), Object(s.d)(e.optionProductId) && a.a.createElement(o.c, null, a.a.createElement(o.c.Message, null, g("cxtalk.purchase.renewal.tooltip.guide"))), Object(s.i)(e.optionProductId) && a.a.createElement(o.c, null, a.a.createElement(o.c.Message, null, g("usagestatus.product.desc.overquota"))))), (Object(Z.b)(e.optionProductId) || Object(s.d)(e.optionProductId)) && a.a.createElement("div", {
                            className: "info"
                        }, a.a.createElement("span", {
                            className: "label"
                        }, g("option.product.renew.count")), a.a.createElement(o.j, {
                            style: {
                                width: "80px"
                            },
                            className: "lwds_input",
                            name: e.optionProductId,
                            value: (null === (t = J[e.optionProductId]) || void 0 === t ? void 0 : t.itemCount) || "",
                            onChange: function(t) {
                                return function(e, t) {
                                    return ae(void 0, void 0, void 0, regeneratorRuntime.mark((function n() {
                                        var r, a, o;
                                        return regeneratorRuntime.wrap((function(n) {
                                            for (;;) switch (n.prev = n.next) {
                                                case 0:
                                                    if (r = e.target, a = r.name, o = r.value, /^\d*$/.test(o)) {
                                                        n.next = 3;
                                                        break
                                                    }
                                                    return n.abrupt("return");
                                                case 3:
                                                    if (!o.startsWith("0") || "0" === o) {
                                                        n.next = 5;
                                                        break
                                                    }
                                                    return n.abrupt("return");
                                                case 5:
                                                    if (!(o.length > 3)) {
                                                        n.next = 7;
                                                        break
                                                    }
                                                    return n.abrupt("return");
                                                case 7:
                                                    if (!("" !== o && Number(o) > 999)) {
                                                        n.next = 9;
                                                        break
                                                    }
                                                    return n.abrupt("return");
                                                case 9:
                                                    if ("0" !== o) {
                                                        n.next = 16;
                                                        break
                                                    }
                                                    if (!Object(s.d)(t)) {
                                                        n.next = 13;
                                                        break
                                                    }
                                                    return z(Object.assign(Object.assign({}, J), re({}, a, Object.assign(Object.assign({}, J[a]), {
                                                        itemCount: "1"
                                                    })))), n.abrupt("return");
                                                case 13:
                                                    return n.next = 15, Object(y.a)({
                                                        title: g("option.count.error.alert", {
                                                            optionProductName: O.a[t]
                                                        }),
                                                        description: g("option.count.error.desc")
                                                    });
                                                case 15:
                                                    return n.abrupt("return");
                                                case 16:
                                                    z(Object.assign(Object.assign({}, J), re({}, a, Object.assign(Object.assign({}, J[a]), {
                                                        itemCount: o
                                                    }))));
                                                case 17:
                                                case "end":
                                                    return n.stop()
                                            }
                                        }), n)
                                    })))
                                }(t, e.subOptionId)
                            },
                            disabled: R || D || (null === (n = J[e.optionProductId]) || void 0 === n ? void 0 : n.disabled)
                        })))
                    })))), a.a.createElement("ul", {
                        className: "lw_note_list"
                    }, a.a.createElement("li", null, g("usagestatus.product.desc.renewalDate")), a.a.createElement("li", null, g("usagestatus.product.desc.renewalsame")), Object(N.i)(m.productId) === N.e.WORKS && a.a.createElement("li", null, g("usagestatus.product.desc.domainsetting")), Object(N.i)(m.productId) !== N.e.ROGER && fe && ![p.e.MONTHLY, p.e.MONTHLY_LICENSE].includes(m.plan) && a.a.createElement("li", null, g("usagestatus.product.desc.annualLicense")), (Object(N.i)(m.productId) === N.e.ROGER || fe && ![p.e.MONTHLY, p.e.MONTHLY_LICENSE].includes(m.plan)) && a.a.createElement("li", null, g("usagestatus.product.desc.licensereduce")), be && a.a.createElement("li", null, g("monthly.note.renewal.guide"))), a.a.createElement("div", {
                        className: "btn_cover"
                    }, a.a.createElement(o.d, {
                        label: g("common.cancel"),
                        onClick: function() {
                            return Ee()
                        }
                    }), a.a.createElement(o.d, {
                        label: g("common.save"),
                        type: "contained",
                        onClick: function() {
                            return ae(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var t, n;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (R || !D) {
                                                e.next = 3;
                                                break
                                            }
                                            return e.next = 3, Object(y.e)((function(e, t) {
                                                return {
                                                    type: "alert",
                                                    title: g("usagestatus.product.renewal.layer.dontRenew.title"),
                                                    descriptions: g("usagestatus.product.renewal.layer.dontRenew.desc"),
                                                    checks: g("usagestatus.product.agree"),
                                                    onConfirm: e,
                                                    onCancel: t
                                                }
                                            }));
                                        case 3:
                                            if (R) {
                                                e.next = 9;
                                                break
                                            }
                                            return e.next = 6, Promise.all(Object.keys(J).map((function(e) {
                                                return ae(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                                    var n;
                                                    return regeneratorRuntime.wrap((function(t) {
                                                        for (;;) switch (t.prev = t.next) {
                                                            case 0:
                                                                if (!(n = J[e].itemCount) || !(Number(n) > Q.a || Number(n) < 1)) {
                                                                    t.next = 5;
                                                                    break
                                                                }
                                                                return t.next = 4, Object(y.a)((function(t, n) {
                                                                    return {
                                                                        title: g("option.count.error.alert", {
                                                                            optionProductName: O.a[e]
                                                                        }),
                                                                        description: g("cxtalk.purchase.count.alert.desc"),
                                                                        onConfirm: n
                                                                    }
                                                                }));
                                                            case 4:
                                                                return t.abrupt("return", !1);
                                                            case 5:
                                                                return t.abrupt("return", !0);
                                                            case 6:
                                                            case "end":
                                                                return t.stop()
                                                        }
                                                    }), t)
                                                })))
                                            })));
                                        case 6:
                                            if (t = e.sent, !(T && T.length > 0 && t.includes(!1))) {
                                                e.next = 9;
                                                break
                                            }
                                            return e.abrupt("return");
                                        case 9:
                                            return e.prev = 9, _.a.show(), e.next = 13, p.g.changeRenewal(m.subscriptionId, R ? "STAY" : D ? "CANCEL" : "CHANGE", j, F, K);
                                        case 13:
                                            if (n = e.sent, Object.keys($).forEach((function(e) {
                                                    return ae(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                                        var n, r;
                                                        return regeneratorRuntime.wrap((function(t) {
                                                            for (;;) switch (t.prev = t.next) {
                                                                case 0:
                                                                    if (!(null === (n = J[e]) || void 0 === n ? void 0 : n.disabled)) {
                                                                        t.next = 2;
                                                                        break
                                                                    }
                                                                    return t.abrupt("return");
                                                                case 2:
                                                                    return t.next = 4, p.g.changeOptionProductRenewal(m.subscriptionId, e, {
                                                                        option: R ? "STAY" : "CHANGE",
                                                                        subOptionId: R ? void 0 : $[e],
                                                                        itemCount: null === (r = J[e]) || void 0 === r ? void 0 : r.itemCount
                                                                    });
                                                                case 4:
                                                                case "end":
                                                                    return t.stop()
                                                            }
                                                        }), t)
                                                    })))
                                                })), D || !j) {
                                                e.next = 18;
                                                break
                                            }
                                            return e.next = 18, h({
                                                productId: j,
                                                applyDate: G.DateTime.fromFormat(m.planEndDate, "yyyy-MM-dd").plus({
                                                    days: 1
                                                }).toFormat("yyyy.MM.dd").toString(),
                                                licenseCount: Object(N.o)(d) || F === p.e.ANNUAL_LICENSE ? K : void 0,
                                                optionProducts: null == f ? void 0 : f.map((function(e) {
                                                    var t;
                                                    return {
                                                        optionProductId: e.optionProductId,
                                                        subOptionId: Object(s.g)(e.optionProductId) ? $[e.optionProductId] : e.subOptionId,
                                                        itemCount: null === (t = J[e.optionProductId]) || void 0 === t ? void 0 : t.itemCount,
                                                        applyDate: G.DateTime.fromFormat(e.planEndDate, "yyyy-MM-dd").plus({
                                                            days: 1
                                                        }).toFormat("yyyy.MM.dd").toString()
                                                    }
                                                }))
                                            });
                                        case 18:
                                            return e.next = 20, Ee(n.data);
                                        case 20:
                                            e.next = 26;
                                            break;
                                        case 22:
                                            return e.prev = 22, e.t0 = e.catch(9), e.next = 26, Object(y.a)({
                                                title: g("common.exception.tit"),
                                                description: g("common.exception.desc")
                                            });
                                        case 26:
                                            return e.prev = 26, _.a.hide(), e.finish(26);
                                        case 29:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e, null, [
                                    [9, 22, 26, 29]
                                ])
                            })))
                        },
                        disabled: !ne || Object.values(J || {}).some((function(e) {
                            var t = e.itemCount;
                            return "" === t || "0" === t
                        }))
                    })))
                },
                ue = n(1945);

            function ie(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, c, u = [],
                            i = !0,
                            l = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = o.call(n)).done) && (u.push(r.value), u.length !== t); i = !0);
                        } catch (e) {
                            l = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (l) throw a
                            }
                        }
                        return u
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return le(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? le(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function le(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var se = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function c(e) {
                            try {
                                i(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function u(e) {
                            try {
                                i(r.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, u)
                        }
                        i((r = r.apply(e, t || [])).next())
                    }))
                },
                de = G.DateTime.local().setZone("UTC+9"),
                pe = function(e) {
                    var t, n = e.isPartnerClient,
                        l = void 0 !== n && n,
                        s = e.disableBtn,
                        m = void 0 !== s && s,
                        f = e.productId,
                        b = e.products,
                        E = e.optionProductDetails,
                        y = e.subscriptions,
                        v = e.subscription,
                        _ = e.renewal,
                        I = e.optionProductRenewals,
                        h = e.subscriptionOrders,
                        g = e.optionProductOrders,
                        T = e.optionProducts,
                        C = e.assignedLicenseCount,
                        A = e.onSwitchReservation,
                        R = e.onCompleteRenewal,
                        S = e.onDelete,
                        P = e.onRefresh,
                        D = Object(c.a)().t,
                        w = Object(i.h)(),
                        x = new N.b(f),
                        j = (null == v ? void 0 : v.status) === p.f.ACTIVE && [p.e.TRIAL, p.e.TRIAL_LICENSE].includes(v.plan),
                        k = (null == v ? void 0 : v.status) === p.f.SUSPENDED_TRIALEND,
                        K = ie(Object(r.useState)(!1), 2),
                        B = K[0],
                        W = K[1],
                        $ = ie(Object(r.useState)(!1), 2),
                        Z = $[0],
                        X = $[1],
                        J = ie(Object(r.useState)(!1), 2),
                        Q = J[0],
                        ee = J[1],
                        te = ie(Object(r.useState)(!1), 2),
                        ne = te[0],
                        re = te[1],
                        ae = ie(Object(r.useState)("CANCEL" === (null == _ ? void 0 : _.option)), 2),
                        oe = ae[0],
                        le = ae[1],
                        pe = Object(r.useContext)(Y.a),
                        me = pe.checkSuspendedOverDue,
                        fe = pe.checkRegisteredPaymentMethod,
                        be = Object(F.e)().data.domain,
                        Ee = "START_PAID_SERVICE" === (null == h ? void 0 : h.type),
                        ye = "ADD_LICENSE" === (null == h ? void 0 : h.type),
                        ve = "CANCEL" === (null == h ? void 0 : h.type),
                        _e = null == g ? void 0 : g.some((function(e) {
                            return Object(N.i)(e.optionProductId) === x.productGroupId
                        })),
                        Ie = g ? null === (t = g.find((function(e) {
                            return e.subscriptionId === (null == v ? void 0 : v.subscriptionId)
                        }))) || void 0 === t ? void 0 : t.type : null,
                        Ne = function() {
                            v && U.a.open({
                                subscription: v,
                                subscriptionOrders: h || {},
                                onClose: function(e) {
                                    U.a.close(), e && window.location.reload()
                                },
                                onClickPay: function() {
                                    w.push("/billing/billing-history"), U.a.close()
                                }
                            })
                        };
                    return a.a.createElement("li", {
                        className: k ? "expired" : ""
                    }, a.a.createElement("div", {
                        className: "item_status",
                        onClick: function() {
                            B ? (W(!1), ee(!1), re(!1), X(!1)) : (W(!0), X(!0))
                        }
                    }, a.a.createElement("span", {
                        className: M()("thumbnail", V.a[f])
                    }), a.a.createElement("div", {
                        className: "title"
                    }, a.a.createElement("strong", {
                        className: "product_name"
                    }, O.d[f]), k ? a.a.createElement("span", {
                        className: "badge gray"
                    }, D("purchase.products.trialExpired.tag")) : j && a.a.createElement("span", {
                        className: "badge blue"
                    }, D("purchase.products.trial.tag"))), a.a.createElement("div", {
                        className: "infomation"
                    }, a.a.createElement(a.a.Fragment, null, j && a.a.createElement("span", {
                        className: "text_cover"
                    }, k ? D("usagestatus.product.trialExpired") : "".concat(O.b[v.productId], " ").concat(D("usagestatus.product.trial.jp"))), a.a.createElement("span", {
                        className: "text_cover"
                    }, (null == v ? void 0 : v.planStartDate) && "".concat(G.DateTime.fromFormat(null == v ? void 0 : v.planStartDate, "yyyy-MM-dd").toFormat("yyyy.MM.dd"), " ~ "), (null == v ? void 0 : v.planEndDate) && "".concat(G.DateTime.fromFormat(null == v ? void 0 : v.planEndDate, "yyyy-MM-dd").toFormat("yyyy.MM.dd"))), ![p.e.FREE, p.e.FREE_LICENSE, p.e.TRIAL, p.e.TRIAL_LICENSE].includes(null == v ? void 0 : v.plan) && a.a.createElement("span", {
                        className: "text_cover"
                    }, [p.e.MONTHLY, p.e.MONTHLY_LICENSE].includes(null == v ? void 0 : v.plan) && "".concat(D("monthly.table.contract.monthly"), " "), [p.e.ANNUAL, p.e.ANNUAL_LICENSE].includes(null == v ? void 0 : v.plan) && "".concat(D("monthly.table.contract.annual"), " "), [p.e.ANNUAL_PREPAY, p.e.ANNUAL_PREPAY_LICENSE].includes(null == v ? void 0 : v.plan) && "".concat(D("pay.word.contract.annualprepaid"), " "), (Q && oe || !Q && "CANCEL" === (null == _ ? void 0 : _.option)) && a.a.createElement("span", {
                        className: "text_weak"
                    }, "(", D("usagestatus.product.renewal.dontRenew"), ")")), Ee && a.a.createElement(a.a.Fragment, null, a.a.createElement("span", {
                        className: "text_cover"
                    }, a.a.createElement(u.a, {
                        i18nKey: "purchase.products.inuse.swtchPaidResv.date.JP",
                        values: {
                            reservDate: G.DateTime.fromFormat(h.applyDate, "yyyy-MM-dd").toFormat("yyyy.MM.dd")
                        },
                        components: [a.a.createElement("span", {
                            className: "text_weak"
                        })]
                    }), !l && a.a.createElement(o.d, {
                        label: D("purchase.products.btn.changeReservation"),
                        className: "btn_point_link",
                        onClick: Object(d.b)((function() {
                            v && A({
                                productGroupId: x.productGroup.productGroupId,
                                subscription: v,
                                optionProducts: T,
                                subscriptionOrders: h,
                                optionProductOrders: g || [],
                                optionProductDetails: E
                            })
                        }))
                    }))), !Ee && [p.e.TRIAL, p.e.TRIAL_LICENSE].includes(null == v ? void 0 : v.plan) && (null == v ? void 0 : v.planEndDate) && a.a.createElement(a.a.Fragment, null, k ? a.a.createElement("span", {
                        className: "text_cover point_red"
                    }, D("usagestatus.product.expirationDday", {
                        dday: Math.ceil(G.DateTime.fromFormat(null == v ? void 0 : v.planEndDate, "yyyy-MM-dd").plus({
                            days: 30
                        }).diffNow().as("days"))
                    })) : a.a.createElement("span", {
                        className: "text_cover point_red"
                    }, D("usagestatus.product.trialDday", {
                        dday: Math.ceil(G.DateTime.fromFormat(null == v ? void 0 : v.planEndDate, "yyyy-MM-dd").diffNow().as("days"))
                    }))), !Ee && (!L.a.isEmpty(h) || _e) && a.a.createElement(a.a.Fragment, null, a.a.createElement("span", {
                        className: M()("text_cover", {
                            point_red: ve || Ie === p.c.CANCEL
                        })
                    }, Ie === p.c.APPLY && g && a.a.createElement(u.a, {
                        i18nKey: "purchase.products.inuse.optionResv.date",
                        values: {
                            reservDate: G.DateTime.fromFormat(g[0].applyDate, "yyyy-MM-dd").toFormat("yyyy.MM.dd")
                        },
                        components: [a.a.createElement("span", {
                            className: "text_weak"
                        })]
                    }), ve ? a.a.createElement(u.a, {
                        i18nKey: "purchase.products.inuse.cancelResv.date",
                        values: {
                            datetime: G.DateTime.fromFormat(h.applyDate, "yyyy-MM-dd").toFormat("yyyy.MM.dd")
                        }
                    }) : Ie === p.c.CANCEL && g && a.a.createElement(u.a, {
                        i18nKey: "purchase.products.inuse.cancelResv.option.date",
                        values: {
                            datetime: G.DateTime.fromFormat(g[0].applyDate, "yyyy-MM-dd").toFormat("yyyy.MM.dd")
                        }
                    }), !l && _e && a.a.createElement(o.d, {
                        label: D("purchase.products.btn.changeReservation"),
                        className: "btn_point_link",
                        onClick: Object(d.b)((function() {
                            v && A({
                                productGroupId: x.productGroup.productGroupId,
                                subscription: v,
                                optionProducts: T,
                                subscriptionOrders: h || {},
                                optionProductOrders: g || [],
                                optionProductDetails: E
                            })
                        }))
                    }))))), [p.e.FREE_LICENSE, p.e.TRIAL_LICENSE, p.e.MONTHLY_LICENSE, p.e.ANNUAL_LICENSE, p.e.ANNUAL_PREPAY_LICENSE].includes(null == v ? void 0 : v.plan) && a.a.createElement("div", {
                        className: "infomation"
                    }, a.a.createElement("span", {
                        className: "text_cover license"
                    }, Object(N.j)(x.productGroup.productGroupId) && a.a.createElement(a.a.Fragment, null, D("pay.usagestatus.dashboard.lbl.license"), " ", a.a.createElement("strong", null, (null == v ? void 0 : v.licenseCount) ? Object(H.a)(v.licenseCount) : 0)), Object(N.o)(x.productGroup.productGroupId) && !k && a.a.createElement(a.a.Fragment, null, D("usagestatus.license.info"), " ", a.a.createElement("strong", null, "".concat(Object(H.a)(C))), (null == v ? void 0 : v.licenseCount) ? " / ".concat(Object(H.a)(v.licenseCount)) : " / 0", a.a.createElement(o.d, {
                        label: D("usagestatus.licenseAssign.btn"),
                        className: "btn_point_link",
                        onClick: function() {
                            w.push("/billing/license-manage#detail/".concat(Object(N.i)(null == v ? void 0 : v.productId)))
                        }
                    })), !ye && !k && !l && a.a.createElement(o.d, {
                        label: D("licenseAddReduce.btn"),
                        className: "btn_point_link",
                        onClick: Object(d.b)(Ne)
                    })), ye && a.a.createElement("span", {
                        className: "text_cover"
                    }, a.a.createElement(u.a, {
                        i18nKey: "usagestatus.product.addReserv",
                        values: {
                            licenseNum: Object(H.a)(null == h ? void 0 : h.licenseCount),
                            datetime: G.DateTime.fromFormat(null == h ? void 0 : h.applyDate, "yyyy-MM-dd").toFormat("yyyy.MM.dd")
                        },
                        components: [a.a.createElement("span", {
                            className: "text_weak"
                        })]
                    }), !l && a.a.createElement(o.d, {
                        label: D("purchase.products.btn.changeReservation"),
                        className: "btn_point_link",
                        onClick: Object(d.b)(Ne)
                    }))), !Ee && !l && (j || k || [p.e.FREE, p.e.FREE_LICENSE].includes(null == v ? void 0 : v.plan)) && a.a.createElement("div", {
                        className: "action_cover"
                    }, a.a.createElement(o.d, {
                        label: D("usagestatus.product.btn.paidConversion"),
                        type: "contained",
                        onKeyDown: function(e) {
                            "Enter" === e.key && e.preventDefault()
                        },
                        onClick: Object(d.b)((function() {
                            return se(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (e.t0 = me(), !e.t0) {
                                                e.next = 5;
                                                break
                                            }
                                            return e.next = 4, fe();
                                        case 4:
                                            e.t0 = e.sent;
                                        case 5:
                                            if (!e.t0) {
                                                e.next = 7;
                                                break
                                            }
                                            se(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                                var t;
                                                return regeneratorRuntime.wrap((function(e) {
                                                    for (;;) switch (e.prev = e.next) {
                                                        case 0:
                                                            (j || k) && (t = Object(ue.b)(v.productId), w.push({
                                                                pathname: "/billing/apply-product/".concat(x.productGroup.productGroupId),
                                                                state: {
                                                                    productGroupId: x.productGroup.productGroupId,
                                                                    domainName: t === N.f.WORKS_ADVANCED ? be : void 0,
                                                                    selectedBasicProduct: {
                                                                        productId: t,
                                                                        planPeriod: Object(N.o)(t) ? p.e.MONTHLY_LICENSE : p.e.MONTHLY
                                                                    },
                                                                    selectedOptionProduct: (null == T ? void 0 : T.map((function(e) {
                                                                        var t, n = e.optionProductId,
                                                                            r = e.subOptionId,
                                                                            a = e.itemCount;
                                                                        return {
                                                                            productGroupId: Object(N.i)(v.productId),
                                                                            optionProductId: n,
                                                                            subOptionId: r,
                                                                            itemCount: a,
                                                                            avaiableProductIds: (null === (t = E.find((function(e) {
                                                                                return e.optionProductId === n
                                                                            }))) || void 0 === t ? void 0 : t.availableProductIds) || []
                                                                        }
                                                                    }))) || [],
                                                                    planPeriod: Object(N.o)(t) ? p.e.MONTHLY_LICENSE : p.e.MONTHLY,
                                                                    applyDate: de.toFormat("yyyy.MM.dd")
                                                                }
                                                            })), [p.e.FREE, p.e.FREE_LICENSE].includes(null == v ? void 0 : v.plan) && w.push({
                                                                pathname: "/billing/apply-product/".concat(x.productGroup.productGroupId),
                                                                state: {
                                                                    productGroupId: x.productGroup.productGroupId
                                                                }
                                                            });
                                                        case 2:
                                                        case "end":
                                                            return e.stop()
                                                    }
                                                }), e)
                                            })));
                                        case 7:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        })),
                        disabled: m
                    })), a.a.createElement("button", {
                        type: "button",
                        className: M()("btn_toggle_option", {
                            selected: Z
                        })
                    }, a.a.createElement("i", {
                        className: "blind"
                    }, D("common.viewdetail")))), B && a.a.createElement("div", {
                        className: "option_cover"
                    }, !l && a.a.createElement("div", {
                        className: "upper_btn_cover"
                    }, ![p.e.FREE, p.e.TRIAL, p.e.FREE_LICENSE, p.e.TRIAL_LICENSE].includes(null == v ? void 0 : v.plan) && a.a.createElement(o.d, {
                        label: D("usagestatus.product.btn.renewal"),
                        className: M()("btn_option_select", {
                            selected: Q
                        }),
                        onClick: function() {
                            Q ? (ee(!1), X(!0)) : (ee(!0), re(!1), X(!1))
                        }
                    }), a.a.createElement(o.d, {
                        label: D("usagestatus.product.btn.cancellation"),
                        className: M()("btn_option_select", {
                            selected: ne
                        }),
                        onClick: function() {
                            ne ? (re(!1), X(!0)) : (re(!0), ee(!1), X(!1))
                        }
                    }), (j && !k || ![p.e.FREE, p.e.TRIAL, p.e.FREE_LICENSE, p.e.TRIAL_LICENSE].includes(null == v ? void 0 : v.plan)) && a.a.createElement(o.d, {
                        label: D(j && !k ? "usagestatus.product.btn.trialmanage" : "usagestatus.product.btn.upgrade"),
                        className: "lwds_button side_btn",
                        onClick: function() {
                            return se(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.next = 2, me();
                                        case 2:
                                            e.sent && w.push({
                                                pathname: "/billing/apply-product/".concat(x.productGroup.productGroupId),
                                                state: {
                                                    productGroupId: x.productGroup.productGroupId
                                                }
                                            });
                                        case 4:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        },
                        disabled: m
                    })), Z && !(Q || ne) && a.a.createElement(z, {
                        subscription: v,
                        optionProducts: T
                    }), Q && !ne && a.a.createElement(ce, {
                        subscription: v,
                        productId: f,
                        optionProducts: T,
                        products: b,
                        optionProductDetails: E.filter((function(e) {
                            var t = e.optionProductId;
                            return N.d.TRANSITION_TIME_ADD_TYPE1_ONCE !== t
                        })).filter((function(e) {
                            return e.productGroupId === x.productGroup.productGroupId
                        })),
                        renewal: _,
                        optionProductRenewals: I,
                        onCheckedContractEnd: function(e) {
                            le(e)
                        },
                        onClose: function(e) {
                            ee(!1), X(!e), W(!e), e && P(!1)
                        },
                        onCompleteRenewal: function(e) {
                            R(e)
                        }
                    }), ne && !Q && a.a.createElement(q, {
                        data: {
                            subscription: v,
                            subscriptions: y,
                            optionProducts: T
                        },
                        onDelete: function(e) {
                            S(Object.assign(Object.assign({}, e), {
                                subscriptionOrders: h,
                                productGroupId: x.productGroup.productGroupId
                            }))
                        },
                        onClose: function() {
                            re(!1), X(!0)
                        }
                    })))
                },
                me = function(e) {
                    var t, n = e.data,
                        r = e.onClose,
                        i = Object(c.a)().t;
                    return a.a.createElement(f.a, null, a.a.createElement(m.a, {
                        className: "ly_common ly_product_plan"
                    }, a.a.createElement("h3", {
                        className: "tit"
                    }, a.a.createElement(u.a, {
                        i18nKey: "usagestatus.product.renewal.layer.done.title"
                    })), a.a.createElement("div", {
                        className: "scroller"
                    }, a.a.createElement("div", {
                        className: "summary_box"
                    }, a.a.createElement("dl", null, a.a.createElement("dt", {
                        className: "title"
                    }, a.a.createElement("strong", null, i("usagestatus.product.renewal.layer.done.date.jp.tlt"))), a.a.createElement("dd", {
                        className: "value"
                    }, a.a.createElement("strong", null, n.applyDate)))), a.a.createElement("ul", {
                        className: "apply_date"
                    }, a.a.createElement("li", null, a.a.createElement("span", {
                        className: "plan_name"
                    }, O.d[n.productId]), " : ".concat(O.b[n.productId]), n.licenseCount && ", ".concat(i("usagestatus.product.renewal.licensenum", {
                        licensenum: Object(H.a)(n.licenseCount)
                    }))), null === (t = n.optionProducts) || void 0 === t ? void 0 : t.filter((function(e) {
                        var t = e.optionProductId;
                        return N.d.TRANSITION_TIME_ADD_TYPE1_ONCE !== t
                    })).map((function(e) {
                        return a.a.createElement("li", null, a.a.createElement("span", {
                            className: "plan_name"
                        }, O.a[e.subOptionId]), Object(N.n)(e.optionProductId) ? " : ".concat(Object(O.f)(e.subOptionId)) : " : ".concat(i("usagestatus.product.renewal.layer.done.info.paid")), (Object(Z.b)(e.optionProductId) || Object(N.k)(e.optionProductId)) && e.itemCount && ", ".concat(i("ainote.option.count.variable", {
                            n: e.itemCount
                        })))
                    })))), a.a.createElement("div", {
                        className: "btn_box"
                    }, a.a.createElement(o.d, {
                        type: "contained",
                        label: i("common.confirm"),
                        onClick: function() {
                            return r()
                        }
                    })), a.a.createElement("button", {
                        type: "button",
                        className: "btn_close",
                        onClick: function() {
                            return r()
                        }
                    }, i("common.close"))))
                },
                fe = n(141),
                be = n(1758);

            function Ee(e) {
                return (Ee = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function ye(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Ee(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != Ee(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Ee(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function ve(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, c, u = [],
                            i = !0,
                            l = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = o.call(n)).done) && (u.push(r.value), u.length !== t); i = !0);
                        } catch (e) {
                            l = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (l) throw a
                            }
                        }
                        return u
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return _e(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? _e(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function _e(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var Ie = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function c(e) {
                            try {
                                i(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function u(e) {
                            try {
                                i(r.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, u)
                        }
                        i((r = r.apply(e, t || [])).next())
                    }))
                },
                Ne = G.DateTime.local().setZone("UTC+9"),
                Oe = Ne.plus({
                    days: 1
                }).toFormat("yyyy.MM.dd"),
                he = function(e) {
                    var t = e.data,
                        n = e.onClose,
                        i = Object(r.useCallback)((function(e) {
                            var n = e.optionProductId;
                            return Object(N.i)(n) === t.productGroupId
                        }), [t.productGroupId]),
                        s = !L.a.isEmpty(t.subscriptionOrders) && "START_PAID_SERVICE" === t.subscriptionOrders.type,
                        d = s ? G.DateTime.fromFormat(t.subscriptionOrders.applyDate, "yyyy-MM-dd").toFormat("yyyy.MM.dd") : t.optionProductOrders.some(i) ? G.DateTime.fromFormat(t.optionProductOrders.filter(i)[0].applyDate, "yyyy-MM-dd").toFormat("yyyy.MM.dd") : Oe,
                        b = t.subscription.planEndDate ? s ? G.DateTime.fromFormat(t.subscription.planEndDate, "yyyy-MM-dd").plus({
                            days: 30
                        }).toFormat("yyyy.MM.dd") : G.DateTime.fromFormat(t.subscription.planEndDate, "yyyy-MM-dd").toFormat("yyyy.MM.dd") : Object(N.m)(t.subscription.productId) ? Ne.plus({
                            days: 60
                        }).toFormat("yyyy.MM.dd") : void 0,
                        v = Object(c.a)().t,
                        I = Object(ue.c)(),
                        g = ve(Object(r.useState)((function() {
                            var e;
                            return (null === (e = t.subscriptionOrders) || void 0 === e ? void 0 : e.applyDate) ? G.DateTime.fromFormat(t.subscriptionOrders.applyDate, "yyyy-MM-dd").toFormat("yyyy.MM.dd") : t.optionProductOrders.some(i) ? G.DateTime.fromFormat(t.optionProductOrders.filter(i)[0].applyDate, "yyyy-MM-dd").toFormat("yyyy.MM.dd") : Object(h.h)(t.subscription.productId) && "ACTIVE" === t.subscription.status ? G.DateTime.fromFormat(t.subscription.planEndDate, "yyyy-MM-dd").plus({
                                day: 1
                            }).toFormat("yyyy.MM.dd") : Oe
                        })), 2),
                        T = g[0],
                        C = g[1],
                        A = ve(Object(r.useState)("RESERVATION"), 2),
                        R = A[0],
                        S = A[1],
                        P = t.optionProductOrders.filter(i).some((function(e) {
                            var t = e.type;
                            return [p.c.APPLY, p.c.START_PAID_SERVICE].includes(t)
                        })),
                        D = function() {
                            return Ie(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (!L.a.isEmpty(t.subscriptionOrders) || !P) {
                                                e.next = 7;
                                                break
                                            }
                                            return e.next = 3, p.g.getOptionProducts(t.subscription.subscriptionId, ["DELETED"]);
                                        case 3:
                                            if (!e.sent.filter((function(e) {
                                                    var t = e.optionProductId;
                                                    return N.d.TRANSITION_TIME_ADD_TYPE1_ONCE !== t
                                                })).some((function(e) {
                                                    var n, r = e.optionProductId,
                                                        a = e.plan,
                                                        o = e.deleteDate,
                                                        c = e.planStartDate;
                                                    if (!o || !a) return !1;
                                                    var u = G.DateTime.fromFormat(o, "yyyy-MM-dd"),
                                                        i = G.DateTime.fromFormat(c, "yyyy-MM-dd");
                                                    return (null === (n = t.optionProducts) || void 0 === n ? void 0 : n.some((function(e) {
                                                        var t = e.optionProductId;
                                                        return r === t
                                                    }))) && [p.e.ANNUAL, p.e.ANNUAL_LICENSE].includes(a) && u.year === Ne.year && u.month === Ne.month && (Object(Z.b)(r) || !(i.year === Ne.year && i.month === Ne.month && i.day === Ne.day))
                                                }))) {
                                                e.next = 7;
                                                break
                                            }
                                            return e.next = 7, Object(y.a)((function(e, t) {
                                                return {
                                                    title: v("purchase.products.reApplyBlockAlert.title"),
                                                    description: v("purchase.products.reApplyBlockAlert.desc"),
                                                    onConfirm: t
                                                }
                                            }));
                                        case 7:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        },
                        w = function(e, t, n) {
                            return Ie(void 0, void 0, void 0, regeneratorRuntime.mark((function r() {
                                var o, c, i, s;
                                return regeneratorRuntime.wrap((function(r) {
                                    for (;;) switch (r.prev = r.next) {
                                        case 0:
                                            return r.next = 2, Object(l.e)(e, t, null, "CANCEL");
                                        case 2:
                                            if (r.sent) {
                                                r.next = 7;
                                                break
                                            }
                                            return ye(o = {}, N.d.DRIVE, n && Object(h.d)(n) ? v("gsaas.option.drivePlus") : v("pay.option.drive.lbl")), ye(o, N.d.SHARED_STORAGE, v("pay.option.shared-storage.lbl")), ye(o, N.d.BUSINESS_CONTACT, v("pay.option.contact.lbl")), i = o, ye(c = {}, N.d.DRIVE, "usagestatus.product.cancellation.layer.fail.desc.overquota"), ye(c, N.d.SHARED_STORAGE, "usagestatus.product.cancellation.layer.fail.desc.overquota"), ye(c, N.d.BUSINESS_CONTACT, "usagestatus.product.cancellation.layer.fail.desc.overquota2"), s = c, r.abrupt("return", Object(y.a)((function(e, n) {
                                                return {
                                                    title: v("usagestatus.product.cancellation.layer.fail.title", {
                                                        productName: i[t] || ""
                                                    }),
                                                    description: s[t] ? a.a.createElement(u.a, {
                                                        i18nKey: s[t]
                                                    }) : null,
                                                    onConfirm: n
                                                }
                                            })));
                                        case 7:
                                        case "end":
                                            return r.stop()
                                    }
                                }), r)
                            })))
                        };
                    return a.a.createElement(f.a, null, a.a.createElement(m.a, {
                        className: "ly_common ly_product_plan"
                    }, a.a.createElement("h3", {
                        className: "tit"
                    }, v(s ? "purchase.products.inuse.swtchPaidRes.layer.title" : "purchase.products.inuse.PaidRes.layer.title")), a.a.createElement("div", {
                        className: "scroller"
                    }, a.a.createElement("p", {
                        className: "desc"
                    }, t.productGroupId === N.e.ROGER ? a.a.createElement(u.a, {
                        i18nKey: "purchase.products.inuse.swtchPaidRes.layer.desc.license"
                    }) : a.a.createElement(u.a, {
                        i18nKey: "purchase.products.inuse.swtchPaidRes.layer.desc"
                    })), a.a.createElement("div", {
                        className: "summary_box"
                    }, a.a.createElement("dl", null, a.a.createElement("dt", {
                        className: "title"
                    }, v("purchase.products.inuse.swtchPaidRes.layer.productName")), a.a.createElement("dd", {
                        className: "value"
                    }, !L.a.isEmpty(t.subscriptionOrders) && t.subscriptionOrders.productId && a.a.createElement("span", {
                        className: "text_cover"
                    }, a.a.createElement("strong", null, v("cal_prefix_basic"), " ", "".concat(O.d[t.subscriptionOrders.productId], " ").concat(O.b[t.subscriptionOrders.productId], " "), s && t.subscriptionOrders.licenseCount && v("purchase.products.inuse.swtchPaidRes.layer.license", {
                        licenseNumber: t.subscriptionOrders.licenseCount
                    }))), t.optionProductOrders && t.optionProductOrders.some(i) && a.a.createElement("span", {
                        className: "text_cover"
                    }, a.a.createElement("strong", null, v("purchase.products.inuse.swtchPaidRes.layer.prefixOption"), " ", t.optionProductOrders.filter(i).sort((function(e, t) {
                        return l.a[e.optionProductId] - l.a[t.optionProductId]
                    })).map((function(e) {
                        return "".concat(O.a[e.subOptionId]).concat(Object(N.n)(e.optionProductId) ? " ".concat(Object(O.f)(e.subOptionId)) : "", " ").concat((Object(Z.b)(e.optionProductId) || Object(N.k)(e.optionProductId)) && e.itemCount ? v("ainote.option.count.variable", {
                            n: Object(H.a)(e.itemCount)
                        }) : "")
                    })).join(", ")))), a.a.createElement("dt", {
                        className: "title"
                    }, v("purchase.products.inuse.swtchPaidRes.layer.date")), a.a.createElement("dd", {
                        className: "value"
                    }, a.a.createElement("div", {
                        className: "lwds_radio_cover"
                    }, a.a.createElement("input", {
                        type: "radio",
                        className: "lwds_radio",
                        name: "reserve_date",
                        id: "reserve_date01",
                        checked: "IMMEDIATELY" === R,
                        onChange: function() {
                            return S("IMMEDIATELY")
                        }
                    }), a.a.createElement("label", {
                        htmlFor: "reserve_date01"
                    }, v(s ? "purchase.products.inuse.swtchPaidRes.layer.immedBtn" : "purchase.products.panel.set.startDate.immed"))), a.a.createElement("div", {
                        className: "sub_option"
                    }, a.a.createElement("div", {
                        className: "lwds_radio_cover"
                    }, a.a.createElement("input", {
                        type: "radio",
                        className: "lwds_radio",
                        name: "reserve_date",
                        id: "reserve_date02",
                        checked: "RESERVATION" === R,
                        onChange: function() {
                            return S("RESERVATION")
                        }
                    }), a.a.createElement("label", {
                        htmlFor: "reserve_date02"
                    }, v(s ? "purchase.products.inuse.swtchPaidRes.layer.resBtn" : "purchase.products.panel.set.startDate.reserv"))), a.a.createElement(be.a, {
                        value: T,
                        format: "yyyy.MM.dd",
                        onChange: function(e) {
                            C(e)
                        },
                        minValue: Oe,
                        maxValue: b,
                        showTodayButton: !1,
                        disabled: "RESERVATION" !== R
                    })), a.a.createElement("div", {
                        className: "lwds_radio_cover"
                    }, a.a.createElement("input", {
                        type: "radio",
                        className: "lwds_radio",
                        name: "reserve_date",
                        id: "reserve_date03",
                        checked: "CANCEL" === R,
                        onChange: function() {
                            return S("CANCEL")
                        }
                    }), a.a.createElement("label", {
                        htmlFor: "reserve_date03"
                    }, v("purchase.products.inuse.swtchPaidRes.layer.resCancelBtn")))))), !Object(N.m)(t.subscription.productId) && a.a.createElement("ul", {
                        className: "lw_note_list"
                    }, a.a.createElement("li", null, "START_PAID_SERVICE" === t.subscriptionOrders.type ? v("purchase.products.inuse.swtchPaidRes.layer.dateSetting") : v("purchase.products.inuse.optionResv.dateSetting")), t.productGroupId === N.e.ROGER && a.a.createElement("li", null, v("purchase.products.inuse.swtchPaidRes.layer.addinfo")))), a.a.createElement("div", {
                        className: "btn_box"
                    }, a.a.createElement(o.d, {
                        label: v("common.cancel"),
                        onClick: function() {
                            return n()
                        }
                    }), a.a.createElement(o.d, {
                        label: v("common.confirm"),
                        type: "contained",
                        onClick: function() {
                            return Ie(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var r, a, o, c, u, l, d, m, f;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (e.prev = 0, _.a.show(), "IMMEDIATELY" !== R) {
                                                e.next = 43;
                                                break
                                            }
                                            if (null === (r = t.subscriptionOrders.licenseCount)) {
                                                e.next = 12;
                                                break
                                            }
                                            return e.next = 7, fe.f.getUserCount().then((function(e) {
                                                return e.data.totalCount
                                            }));
                                        case 7:
                                            if (a = e.sent, !(r < a)) {
                                                e.next = 12;
                                                break
                                            }
                                            return e.next = 11, Object(y.a)((function(e, t) {
                                                return {
                                                    title: v("immediate.licenseCount.fail.title"),
                                                    description: v("immediate.licenseCount.fail.desc"),
                                                    onConfirm: t
                                                }
                                            }));
                                        case 11:
                                            return e.abrupt("return");
                                        case 12:
                                            return e.next = 14, I();
                                        case 14:
                                            if (e.sent) {
                                                e.next = 17;
                                                break
                                            }
                                            return e.abrupt("return");
                                        case 17:
                                            return e.next = 19, D();
                                        case 19:
                                            if (!s || ![p.e.MONTHLY_LICENSE, p.e.ANNUAL_LICENSE].includes(t.subscriptionOrders.plan)) {
                                                e.next = 30;
                                                break
                                            }
                                            return e.next = 22, fe.f.getUserCount();
                                        case 22:
                                            if (o = e.sent, c = o.data, u = c.totalCount, l = c.deletedCount, !(u - l > t.subscriptionOrders.licenseCount)) {
                                                e.next = 30;
                                                break
                                            }
                                            return e.next = 30, Object(y.c)((function(e, t) {
                                                return {
                                                    type: "alert",
                                                    title: v("usagestatus.product.cancellation.layer.fail.desc.reservedConversion"),
                                                    description: v("purchase.products.licenseInputMemberAlert.desc"),
                                                    onConfirm: t
                                                }
                                            }));
                                        case 30:
                                            return d = [], t.optionProductOrders.filter(i).filter((function(e) {
                                                return e.type === p.c.CANCEL
                                            })).forEach((function(e) {
                                                var t = e.subscriptionId,
                                                    n = e.optionProductId,
                                                    r = e.subOptionId;
                                                d.push((function() {
                                                    return w(t, n, r)
                                                }))
                                            })), t.optionProductOrders.filter(i).forEach((function(e) {
                                                e.type === p.c.CANCEL && d.push((function() {
                                                    return p.g.deleteOptionProducts(e.subscriptionId, e.optionProductId)
                                                }))
                                            })), s && d.push((function() {
                                                return p.g.paidConversion(t.subscriptionOrders.subscriptionId, t.subscriptionOrders.productId, t.subscriptionOrders.plan, t.subscriptionOrders.licenseCount)
                                            })), t.optionProductOrders.filter(i).forEach((function(e) {
                                                var t = e.type;
                                                t === p.c.APPLY && d.push((function() {
                                                    var t;
                                                    return p.g.applyOptionProduct(e.subscriptionId, e.optionProductId, e.subOptionId, e.plan, null === (t = e.itemCount) || void 0 === t ? void 0 : t.toString())
                                                })), t === p.c.START_PAID_SERVICE && d.push((function() {
                                                    var t;
                                                    return p.g.paidConversionOptionProduct(e.subscriptionId, e.optionProductId, e.subOptionId, null, null === (t = e.itemCount) || void 0 === t ? void 0 : t.toString())
                                                }))
                                            })), e.next = 37, E.a.serial(d);
                                        case 37:
                                            return e.next = 39, Object(y.c)((function(e) {
                                                return {
                                                    type: "confirm",
                                                    title: v(s ? "purchase.products.inuse.swtchPaidRes.alert.immedSuccess" : "purchase.products.apply.alert"),
                                                    onConfirm: e
                                                }
                                            }));
                                        case 39:
                                            return e.next = 41, n(!0);
                                        case 41:
                                            e.next = 76;
                                            break;
                                        case 43:
                                            if ("RESERVATION" !== R) {
                                                e.next = 64;
                                                break
                                            }
                                            return e.next = 46, I();
                                        case 46:
                                            if (e.sent) {
                                                e.next = 49;
                                                break
                                            }
                                            return e.abrupt("return");
                                        case 49:
                                            return e.next = 51, D();
                                        case 51:
                                            return e.next = 53, Object(y.c)((function(e, t) {
                                                return {
                                                    title: v(s ? "purchase.products.inuse.swtchPaidRes.alert.changeRes" : "purchase.products.inuse.optionResv.alert.change"),
                                                    onConfirm: e,
                                                    onCancel: t
                                                }
                                            }));
                                        case 53:
                                            return m = [], s && m.push((function() {
                                                return p.g.changeSubscriptionOrders(t.subscriptionOrders.subscriptionId, G.DateTime.fromFormat(T, "yyyy.MM.dd").toFormat("yyyy-MM-dd"))
                                            })), t.optionProductOrders.filter(i).forEach((function(e) {
                                                var t = e.type;
                                                [p.c.START_PAID_SERVICE, p.c.APPLY].includes(t) && m.push((function() {
                                                    return p.g.changeOptionProductOrders(e.optionProductId, G.DateTime.fromFormat(T, "yyyy.MM.dd").toFormat("yyyy-MM-dd"))
                                                }))
                                            })), e.next = 58, E.a.serial(m);
                                        case 58:
                                            return e.next = 60, Object(y.a)((function(e) {
                                                return {
                                                    type: "confirm",
                                                    title: v(s ? "purchase.products.inuse.swtchPaidRes.alert.changeRes.Success" : "purchase.products.inuse.optionResv.alert.changeSuccess"),
                                                    onConfirm: e
                                                }
                                            }));
                                        case 60:
                                            return e.next = 62, n(!0);
                                        case 62:
                                            e.next = 76;
                                            break;
                                        case 64:
                                            if ("CANCEL" !== R) {
                                                e.next = 76;
                                                break
                                            }
                                            return e.next = 67, Object(y.c)((function(e, t) {
                                                return {
                                                    title: v(s ? "purchase.products.inuse.swtchPaidRes.alert.cancelRes" : "purchase.products.inuse.optionResv.alert.cancel"),
                                                    onConfirm: e,
                                                    onCancel: t
                                                }
                                            }));
                                        case 67:
                                            return f = [], t.optionProductOrders.filter(i).forEach((function(e) {
                                                f.push((function() {
                                                    return p.g.deleteOptionProductOrders(e.optionProductId)
                                                }))
                                            })), s && f.push((function() {
                                                return p.g.deleteSubscriptionOrders(t.subscriptionOrders.subscriptionId)
                                            })), e.next = 72, E.a.serial(f);
                                        case 72:
                                            return e.next = 74, Object(y.a)((function(e) {
                                                return {
                                                    type: "confirm",
                                                    title: v(s ? "purchase.products.inuse.swtchPaidRes.alert.cancelRes.Sucess" : "purchase.products.inuse.optionResv.alert.cancelSuccess"),
                                                    onConfirm: e
                                                }
                                            }));
                                        case 74:
                                            return e.next = 76, n(!0);
                                        case 76:
                                            e.next = 85;
                                            break;
                                        case 78:
                                            if (e.prev = 78, e.t0 = e.catch(0), "OVER_QUOTA" !== e.t0.message) {
                                                e.next = 82;
                                                break
                                            }
                                            return e.abrupt("return");
                                        case 82:
                                            if (Object(y.d)(e.t0)) {
                                                e.next = 85;
                                                break
                                            }
                                            return e.next = 85, Object(y.a)((function(e, t) {
                                                return {
                                                    title: v("common.exception.tit"),
                                                    description: v("common.exception.desc"),
                                                    onConfirm: t
                                                }
                                            }));
                                        case 85:
                                            return e.prev = 85, _.a.hide(), e.finish(85);
                                        case 88:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e, null, [
                                    [0, 78, 85, 88]
                                ])
                            })))
                        },
                        disabled: (s || t.optionProductOrders.some(i)) && "RESERVATION" === R && d === T
                    })), a.a.createElement("button", {
                        type: "button",
                        className: "btn_close",
                        onClick: function() {
                            return n()
                        }
                    }, v("common.close"))))
                };

            function ge(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, c, u = [],
                            i = !0,
                            l = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = o.call(n)).done) && (u.push(r.value), u.length !== t); i = !0);
                        } catch (e) {
                            l = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (l) throw a
                            }
                        }
                        return u
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Te(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Te(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Te(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            t.a = function(e) {
                var t = e.title,
                    n = e.data,
                    p = e.subscriptions,
                    m = e.products,
                    f = e.optionProductDetails,
                    b = e.optionProductOrders,
                    E = e.onRefresh,
                    y = e.isPartnerClient,
                    v = void 0 !== y && y,
                    _ = e.disableBtn,
                    I = void 0 !== _ && _,
                    N = Object(c.a)().t,
                    O = Object(i.h)(),
                    h = ge(Object(r.useState)(), 2),
                    g = h[0],
                    T = h[1],
                    C = ge(Object(r.useState)(), 2),
                    A = C[0],
                    R = C[1],
                    S = ge(Object(r.useState)(), 2),
                    P = S[0],
                    D = S[1];
                return 0 === n.length ? a.a.createElement(a.a.Fragment, null, a.a.createElement("div", {
                    className: "sub_header"
                }, a.a.createElement("h4", {
                    className: "sub_title"
                }, a.a.createElement(u.a, {
                    i18nKey: "usagestatus.product.num",
                    components: [a.a.createElement("span", {
                        className: "cnt"
                    })],
                    values: {
                        N: 0
                    }
                })), !t && v && a.a.createElement("p", {
                    className: "desc"
                }, a.a.createElement(u.a, {
                    i18nKey: "purchase.products.partner.title",
                    components: [a.a.createElement(o.b, {
                        className: "link",
                        onClick: Object(d.a)((function() {
                            O.push("/partners")
                        }))
                    })]
                }))), a.a.createElement("div", {
                    className: "lwds_empty_nofunc"
                }, a.a.createElement("strong", {
                    className: "lwds_empty_title"
                }, N("usagestatus.product.zero.title")), a.a.createElement("p", {
                    className: "lwds_empty_desc"
                }, N("purchase.products.finish.desc")), !v && a.a.createElement(o.b, {
                    className: "lwds_empty_link",
                    onClick: function() {
                        return O.push("/billing/apply-product")
                    }
                }, N("usagestatus.product.zero.btn")))) : a.a.createElement(a.a.Fragment, null, a.a.createElement("div", {
                    className: "sub_header"
                }, a.a.createElement("h4", {
                    className: "sub_title"
                }, t || a.a.createElement(u.a, {
                    i18nKey: "usagestatus.product.num",
                    components: [a.a.createElement("span", {
                        className: "cnt"
                    })],
                    values: {
                        N: n.length
                    }
                })), !t && v && a.a.createElement("p", {
                    className: "desc"
                }, a.a.createElement(u.a, {
                    i18nKey: "purchase.products.partner.title",
                    components: [a.a.createElement(o.b, {
                        className: "link",
                        onClick: Object(d.a)((function() {
                            O.push("/partners")
                        }))
                    })]
                }))), a.a.createElement("ul", {
                    className: "product_inuse"
                }, n.sort((function(e, t) {
                    var n, r;
                    return (null !== (n = l.b[Object(s.a)(e.productId)]) && void 0 !== n ? n : -1) - (null !== (r = l.b[Object(s.a)(t.productId)]) && void 0 !== r ? r : 0)
                })).map((function(e) {
                    return a.a.createElement(pe, {
                        key: e.productId,
                        isPartnerClient: v,
                        disableBtn: I,
                        productId: e.productId,
                        products: m,
                        optionProductDetails: f,
                        subscriptions: p,
                        subscription: p.find((function(t) {
                            return t.productId === e.productId
                        })),
                        renewal: e.renewal,
                        optionProductRenewals: e.optionProductRenewals,
                        subscriptionOrders: e.subscriptionOrders,
                        optionProductOrders: b,
                        optionProducts: e.optionProducts,
                        assignedLicenseCount: e.assignedLicenseCount,
                        onSwitchReservation: T,
                        onCompleteRenewal: R,
                        onDelete: D,
                        onRefresh: E
                    })
                }))), g && a.a.createElement(he, {
                    data: g,
                    onClose: function(e) {
                        T(void 0), e && E(!0)
                    }
                }), A && a.a.createElement(me, {
                    data: A,
                    onClose: function() {
                        return R(void 0)
                    }
                }), P && a.a.createElement(x, {
                    data: P,
                    onClose: function(e) {
                        D(void 0), e && E(!0)
                    }
                }))
            }
        },
        2297: function(e, t, n) {
            "use strict";
            var r = n(0),
                a = n.n(r),
                o = n(214),
                c = n(140),
                u = n(139),
                i = n(1692),
                l = n(69),
                s = n(215),
                d = n(1694),
                p = n(44),
                m = n(109),
                f = n(4),
                b = n(1707),
                E = n(1704),
                y = n(1736),
                v = n(1744),
                _ = Object(m.b)((function(e) {
                    var t = e.data,
                        n = t.optionProduct,
                        i = t.addItemCount,
                        l = e.onClose,
                        p = Object(u.a)().t,
                        m = n.itemCount,
                        f = null != m ? m : 0,
                        y = Object(r.useMemo)((function() {
                            return f + i
                        }), [f, i]);
                    return a.a.createElement(d.a, null, a.a.createElement(s.a, {
                        className: "ly_common ly_product_plan"
                    }, a.a.createElement("h3", {
                        className: "tit"
                    }, p("option.product.add.layer.title", {
                        productName: b.a[n.subOptionId]
                    })), a.a.createElement("p", {
                        className: "desc"
                    }, p("option.product.add.layer.confirm")), a.a.createElement("div", {
                        className: "scroller"
                    }, a.a.createElement("div", {
                        className: "summary_box"
                    }, a.a.createElement("dl", null, a.a.createElement("dt", {
                        className: "title"
                    }, p("option.product.add.layer.current")), a.a.createElement("dd", {
                        className: "value"
                    }, p("ainote.option.count.variable", {
                        n: Object(E.a)(f)
                    })), a.a.createElement("dt", {
                        className: "title"
                    }, p("option.product.add.layer.plus")), a.a.createElement("dd", {
                        className: "value"
                    }, a.a.createElement("span", {
                        className: "text_cover"
                    }, a.a.createElement("strong", {
                        className: "point_blue"
                    }, p("ainote.option.count.variable", {
                        n: Object(E.a)(i)
                    })))), a.a.createElement("dt", {
                        className: "title"
                    }, p("option.product.renew.count")), a.a.createElement("dd", {
                        className: "value"
                    }, p("ainote.option.count.variable", {
                        n: Object(E.a)(y)
                    })), a.a.createElement("dt", {
                        className: "title"
                    }, p("applieddate")), a.a.createElement("dd", {
                        className: "value"
                    }, c.DateTime.now().toFormat("yyyy.MM.dd"))))), a.a.createElement("div", {
                        className: "btn_box"
                    }, a.a.createElement(o.d, {
                        label: p("common.cancel"),
                        onClick: function() {
                            return l(!1)
                        }
                    }), a.a.createElement(o.d, {
                        label: p("common.confirm"),
                        type: "contained",
                        onClick: function() {
                            return l(!0)
                        }
                    }))))
                }));

            function I(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, c, u = [],
                            i = !0,
                            l = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = o.call(n)).done) && (u.push(r.value), u.length !== t); i = !0);
                        } catch (e) {
                            l = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (l) throw a
                            }
                        }
                        return u
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return N(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? N(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function N(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var O = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function c(e) {
                            try {
                                i(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function u(e) {
                            try {
                                i(r.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, u)
                        }
                        i((r = r.apply(e, t || [])).next())
                    }))
                },
                h = Object(m.b)((function(e) {
                    var t, n = e.optionProduct,
                        m = e.onClose,
                        N = Object(u.a)().t,
                        h = null !== (t = n.itemCount) && void 0 !== t ? t : 0,
                        g = I(Object(r.useState)(""), 2),
                        T = g[0],
                        C = g[1],
                        A = Object(r.useMemo)((function() {
                            return h + (T ? Number(T) : 0)
                        }), [h, T]);
                    return a.a.createElement(d.a, null, a.a.createElement(s.a, {
                        className: "ly_common ly_product_plan"
                    }, a.a.createElement("h3", {
                        className: "tit"
                    }, N("option.product.add.layer.title", {
                        productName: b.a[n.subOptionId]
                    })), a.a.createElement("div", {
                        className: "scroller"
                    }, a.a.createElement("div", {
                        className: "summary_box"
                    }, a.a.createElement("dl", null, a.a.createElement("dt", {
                        className: "title"
                    }, N("option.product.add.layer.current")), a.a.createElement("dd", {
                        className: "value"
                    }, a.a.createElement("strong", {
                        className: "point_blue"
                    }, N("ainote.option.count.variable", {
                        n: Object(E.a)(h)
                    }))), a.a.createElement("dt", {
                        className: "title form_title"
                    }, N("option.product.add.layer.plus")), a.a.createElement("dd", {
                        className: "value"
                    }, a.a.createElement("div", {
                        className: "lwds_tf_cover"
                    }, a.a.createElement(o.j, {
                        placeholder: "0",
                        maxLength: 3,
                        value: T,
                        onChange: function(e) {
                            return O(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                var n;
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            if (n = e.target.value, /^\d*$/.test(n) && "0" !== n) {
                                                t.next = 3;
                                                break
                                            }
                                            return t.abrupt("return");
                                        case 3:
                                            if (!(n.length > 3)) {
                                                t.next = 5;
                                                break
                                            }
                                            return t.abrupt("return");
                                        case 5:
                                            if (!("" !== n && h + Number(n) > 999)) {
                                                t.next = 9;
                                                break
                                            }
                                            return t.next = 8, Object(p.a)({
                                                title: N("option.product.add.layer.alert.title"),
                                                description: N("option.product.add.layer.alert.desc")
                                            });
                                        case 8:
                                            return t.abrupt("return");
                                        case 9:
                                            C(n);
                                        case 10:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })))
                        }
                    }), " ", a.a.createElement(i.a, {
                        i18nKey: "ainote.option.count"
                    }))), a.a.createElement("dt", {
                        className: "title"
                    }, N("option.product.renew.count")), a.a.createElement("dd", {
                        className: "value"
                    }, a.a.createElement("strong", {
                        className: "point_blue"
                    }, N("ainote.option.count.variable", {
                        n: Object(E.a)(A)
                    }))), a.a.createElement("dt", {
                        className: "title"
                    }, N("applieddate")), a.a.createElement("dd", {
                        className: "value"
                    }, c.DateTime.now().toFormat("yyyy.MM.dd")))), a.a.createElement("ul", {
                        className: "lw_note_list"
                    }, Object(y.b)(n.optionProductId) && a.a.createElement("li", null, N("option.product.add.layer.guide")), Object(f.k)(n.optionProductId) && a.a.createElement("li", null, N("cxtalk.purchase.add.channel.layer.guide2")))), a.a.createElement("div", {
                        className: "btn_box"
                    }, a.a.createElement(o.d, {
                        label: N("common.cancel"),
                        onClick: function() {
                            return m()
                        }
                    }), a.a.createElement(o.d, {
                        label: N("common.confirm"),
                        type: "contained",
                        disabled: !T,
                        onClick: function() {
                            return O(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (!(Object(f.k)(n.optionProductId) && A > v.a)) {
                                                e.next = 4;
                                                break
                                            }
                                            return e.next = 3, Object(p.a)({
                                                title: N("option.product.add.layer.alert.title"),
                                                description: N("cxtalk.purchase.add.channel.layer.max.alert")
                                            });
                                        case 3:
                                            return e.abrupt("return");
                                        case 4:
                                            return e.next = 6, _.open({
                                                data: {
                                                    optionProduct: n,
                                                    addItemCount: Number(T)
                                                },
                                                onClose: function(e) {
                                                    return O(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                                        var r, a, o, u;
                                                        return regeneratorRuntime.wrap((function(t) {
                                                            for (;;) switch (t.prev = t.next) {
                                                                case 0:
                                                                    if (!e) {
                                                                        t.next = 16;
                                                                        break
                                                                    }
                                                                    if (r = c.DateTime.now(), !(Object(y.c)(n.optionProductId) && 1 === r.day && r.hour >= 0 && r.hour < 3)) {
                                                                        t.next = 4;
                                                                        break
                                                                    }
                                                                    return t.abrupt("return", Object(p.a)({
                                                                        title: N("domainquota.onetine.alert.title"),
                                                                        description: N("domainquota.onetine.alert.desc")
                                                                    }));
                                                                case 4:
                                                                    return t.prev = 4, a = n.subscriptionId, o = n.optionProductId, u = n.subOptionId, t.next = 8, l.g.addOptionProductItemCount(a, o, Number(T));
                                                                case 8:
                                                                    return t.next = 10, Object(p.c)({
                                                                        type: "confirm",
                                                                        title: N("option.product.add.layer.complete", {
                                                                            optionProductName: b.a[u]
                                                                        }),
                                                                        onConfirm: function() {
                                                                            m(!0), p.c.close()
                                                                        }
                                                                    });
                                                                case 10:
                                                                    t.next = 16;
                                                                    break;
                                                                case 12:
                                                                    return t.prev = 12, t.t0 = t.catch(4), t.next = 16, Object(p.a)({
                                                                        title: N("common.exception.tit"),
                                                                        description: N("common.exception.desc")
                                                                    });
                                                                case 16:
                                                                    _.close();
                                                                case 17:
                                                                case "end":
                                                                    return t.stop()
                                                            }
                                                        }), t, null, [
                                                            [4, 12]
                                                        ])
                                                    })))
                                                }
                                            });
                                        case 6:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        }
                    })), a.a.createElement("button", {
                        type: "button",
                        className: "btn_close",
                        onClick: function() {
                            return m()
                        }
                    }, N("common.close"))))
                }));
            t.a = h
        }
    }
]);
//# sourceMappingURL=27.8042d0de621f9fdbc05c.js.map