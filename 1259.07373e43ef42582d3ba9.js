(window.webpackJsonp = window.webpackJsonp || []).push([
    [1259], {
        1709: function(e, t, r) {
            "use strict";
            r.d(t, "a", (function() {
                return a
            })), r.d(t, "g", (function() {
                return o
            })), r.d(t, "c", (function() {
                return c
            })), r.d(t, "b", (function() {
                return i
            })), r.d(t, "d", (function() {
                return d
            })), r.d(t, "f", (function() {
                return l
            })), r.d(t, "e", (function() {
                return s
            }));
            var n = r(140),
                a = ["byte", "KB", "MB", "GB", "TB"];

            function o(e, t) {
                var r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "byte",
                    n = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
                if ("number" != typeof e) return e;
                var o = a.findIndex((function(e) {
                        return e === r
                    })),
                    c = a.findIndex((function(e) {
                        return e === t
                    }));
                return (e / Math.pow(1024, c - o)).toFixed(n)
            }

            function c(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "byte",
                    r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
                return "number" != typeof e ? e : i(u(t, e), r)
            }

            function u(e, t) {
                return "KB" === e ? 1024 * t : "MB" === e ? 1024 * t * 1024 : "GB" === e ? 1024 * t * 1024 * 1024 : t
            }

            function i(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "",
                    r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
                return e > Math.pow(1024, 4) ? "".concat((e / Math.pow(1024, 4)).toFixed(r)).concat(t, "TB") : e >= Math.pow(1024, 3) ? "".concat((e / Math.pow(1024, 3)).toFixed(r)).concat(t, "GB") : e >= Math.pow(1024, 2) ? "".concat((e / Math.pow(1024, 2)).toFixed(r)).concat(t, "MB") : "".concat((e / 1024).toFixed(r)).concat(t, "KB")
            }

            function d(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "yyyy. L. d. HH:mm",
                    r = arguments.length > 2 ? arguments[2] : void 0;
                if ("number" != typeof e) return e;
                var a = Object.assign({}, r ? {
                    zone: r
                } : {});
                return n.DateTime.fromMillis(e, a).toFormat(t)
            }

            function l(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "yyyy-MM-dd HH:mm";
                return e ? n.DateTime.fromISO(e).toFormat(t) : ""
            }

            function s(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
                return (Number(e) || 0).toFixed(t)
            }
        },
        2054: function(e, t, r) {
            "use strict";
            r.d(t, "a", (function() {
                return d
            }));
            var n = r(10),
                a = r(217),
                o = r(1);

            function c(e) {
                return (c = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function u(e, t) {
                for (var r = 0; r < t.length; r++) {
                    var n = t[r];
                    n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, i(n.key), n)
                }
            }

            function i(e) {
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
            var d = function() {
                function e(t, r) {
                    ! function(e, t) {
                        if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
                    }(this, e), this.optionProductId = t, this.subOptionId = r, this.productGroup = function(e) {
                        switch (e) {
                            case o.a.ACV5:
                            case o.a.ACV4:
                            case o.a.OCE1:
                                return a.a.core;
                            case o.a.COC:
                                return a.a.finance;
                            case o.a.OCE2:
                                return a.a.drive;
                            case o.a.RECORDING_TRANS_SUMMARY_ONCE_CHARGE:
                            case o.a.RECORDING_TRANS_SUMMARY_MONTHLY_CHARGE:
                                return a.a.clovaNote;
                            case o.a.TXI:
                            case o.a.PLG:
                            case o.a.RSV:
                                return a.a.approval;
                            case o.a.MESSAGE_ARCHIVING:
                            case o.a.MAIL_ARCHIVING:
                            case o.a.DRIVE:
                            case o.a.CSTALK_S:
                            case o.a.CSTALK_M:
                            case o.a.CSTALK_L:
                            case o.a.SHARED_STORAGE:
                            case o.a.BUSINESS_CONTACT:
                                return a.a.lineWorks;
                            case o.a.TRANSITION_TIME_ADD_TYPE1_ONCE:
                            case o.a.TRANSITION_TIME_ADD_TYPE1_MONTHLY:
                            case o.a.TRANSITION_TIME_ADD_TYPE2_ONCE:
                            case o.a.TRANSITION_TIME_ADD_TYPE2_MONTHLY:
                                return a.a.aiNote;
                            default:
                                return null
                        }
                    }(t), this.availableProductIds = function(e) {
                        switch (e) {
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
                    }(r)
                }
                var t, r, c;
                return t = e, (r = [{
                    key: "toString",
                    value: function() {
                        switch (this.optionProductId) {
                            case o.a.ACV5:
                                return n.a.t("gsaas.option.arcMail");
                            case o.a.ACV4:
                                return n.a.t("gsaas.option.arcMessage");
                            case o.a.COC:
                                return n.a.t("gsaas.option.corpCard");
                            case o.a.OCE1:
                            case o.a.OCE2:
                                return n.a.t("gsaas.option.coedit");
                            case o.a.RECORDING_TRANS_SUMMARY_ONCE_CHARGE:
                                return n.a.t("clovanote.option.onetime");
                            case o.a.RECORDING_TRANS_SUMMARY_MONTHLY_CHARGE:
                                return n.a.t("clovanote.option.monthly");
                            case o.a.TXI:
                                return n.a.t("gsaas.option.taxInvoice");
                            case o.a.PLG:
                                return n.a.t("gsaas.option.pledge");
                            case o.a.RSV:
                                return n.a.t("gsaas.option.reservation");
                            case o.a.MESSAGE_ARCHIVING:
                                return n.a.t("pay.option.message-archive.lbl");
                            case o.a.MAIL_ARCHIVING:
                                return n.a.t("pay.option.mail-archive.lbl");
                            case o.a.DRIVE:
                                return this.subOptionId === o.d.DRIVE_PLUS_STANDARD || this.subOptionId === o.d.DRIVE_PLUS_ADVANCED ? n.a.t("gsaas.option.drivePlus") : n.a.t("pay.option.drive.lbl");
                            case o.a.CSTALK_S:
                                return n.a.t("cxtalk.product.name.s");
                            case o.a.CSTALK_M:
                                return n.a.t("cxtalk.product.name.m");
                            case o.a.CSTALK_L:
                                return n.a.t("cxtalk.product.name.l");
                            case o.a.SHARED_STORAGE:
                                return n.a.t("gsaas.product.sstg");
                            case o.a.BUSINESS_CONTACT:
                                return n.a.t("pay.option.contact.lbl");
                            case o.a.TRANSITION_TIME_ADD_TYPE1_ONCE:
                                return n.a.t("ainote.option.onetime");
                            case o.a.TRANSITION_TIME_ADD_TYPE1_MONTHLY:
                                return n.a.t("ainote.option.monthly");
                            case o.a.TRANSITION_TIME_ADD_TYPE2_ONCE:
                                return n.a.t("ainote.option.montly.6000");
                            case o.a.TRANSITION_TIME_ADD_TYPE2_MONTHLY:
                                return n.a.t("ainote.option.once.6000");
                            default:
                                return ""
                        }
                    }
                }]) && u(t.prototype, r), c && u(t, c), Object.defineProperty(t, "prototype", {
                    writable: !1
                }), e
            }();
            d.archivingMailTrial = new d(o.a.ACV5, o.d.ACV500), d.archivingMail = new d(o.a.ACV5, o.d.ACV501), d.archivingMessageTrial = new d(o.a.ACV4, o.d.ACV400), d.archivingMessage = new d(o.a.ACV4, o.d.ACV401), d.corporationCardTrial = new d(o.a.COC, o.d.COC00), d.corporationCard = new d(o.a.COC, o.d.COC01), d.officeCoEditForCore = new d(o.a.OCE1, o.d.OCE101), d.officeCoEditForDrive = new d(o.a.OCE2, o.d.OCE201), d.recordingTransSummaryOnceCharge = new d(o.a.RECORDING_TRANS_SUMMARY_ONCE_CHARGE, o.d.RECORDING_TRANS_SUMMARY_ONCE_CHARGE), d.recordingTransSummaryMonthlyCharge = new d(o.a.RECORDING_TRANS_SUMMARY_MONTHLY_CHARGE, o.d.RECORDING_TRANS_SUMMARY_MONTHLY_CHARGE), d.taxInvoice = new d(o.a.TXI, o.d.TXI01), d.pledgeTrial = new d(o.a.PLG, o.d.PLG00), d.pledge = new d(o.a.PLG, o.d.PLG01), d.reservationTrial = new d(o.a.RSV, o.d.RSV00), d.reservation = new d(o.a.RSV, o.d.RSV01), d.lwMessageArchiving = new d(o.a.MESSAGE_ARCHIVING, o.d.MESSAGE_ARCHIVING), d.lwMailArchiving = new d(o.a.MAIL_ARCHIVING, o.d.MAIL_ARCHIVING), d.lwDrive = new d(o.a.DRIVE, o.d.DRIVE), d.lwDrivePlusStd = new d(o.a.DRIVE, o.d.DRIVE_PLUS_STANDARD), d.lwDrivePlusAdv = new d(o.a.DRIVE, o.d.DRIVE_PLUS_ADVANCED), d.CSTalkS = new d(o.a.CSTALK_S, o.d.CSTALK_S), d.CSTalkM = new d(o.a.CSTALK_M, o.d.CSTALK_M), d.CSTalkL = new d(o.a.CSTALK_L, o.d.CSTALK_L), d.lwSotrage1TB = new d(o.a.SHARED_STORAGE, o.d.SHARED_STORAGE_1TB), d.lwSotrage5TB = new d(o.a.SHARED_STORAGE, o.d.SHARED_STORAGE_5TB), d.lwSotrage10TB = new d(o.a.SHARED_STORAGE, o.d.SHARED_STORAGE_10TB), d.lwSotrage25TB = new d(o.a.SHARED_STORAGE, o.d.SHARED_STORAGE_25TB), d.lwSotrage50TB = new d(o.a.SHARED_STORAGE, o.d.SHARED_STORAGE_50TB), d.lwSotrage100TB = new d(o.a.SHARED_STORAGE, o.d.SHARED_STORAGE_100TB), d.lwSotrage500TB = new d(o.a.SHARED_STORAGE, o.d.SHARED_STORAGE_500TB), d.lwBizContact250K = new d(o.a.BUSINESS_CONTACT, o.d.BUSINESS_CONTACT_250K), d.lwBizContact500K = new d(o.a.BUSINESS_CONTACT, o.d.BUSINESS_CONTACT_500K), d.lwBizContact1500K = new d(o.a.BUSINESS_CONTACT, o.d.BUSINESS_CONTACT_1500K), d.lwBizContact5000K = new d(o.a.BUSINESS_CONTACT, o.d.BUSINESS_CONTACT_5000K), d.transitionTimeAddOnceType1 = new d(o.a.TRANSITION_TIME_ADD_TYPE1_ONCE, o.d.TRANSITION_TIME_ADD_TYPE1_ONCE), d.transitionTimeAddMonthlyType1 = new d(o.a.TRANSITION_TIME_ADD_TYPE1_MONTHLY, o.d.TRANSITION_TIME_ADD_TYPE1_MONTHLY), d.transitionTimeAddOnceType2 = new d(o.a.TRANSITION_TIME_ADD_TYPE2_ONCE, o.d.TRANSITION_TIME_ADD_TYPE2_ONCE), d.transitionTimeAddMonthlyType2 = new d(o.a.TRANSITION_TIME_ADD_TYPE2_MONTHLY, o.d.TRANSITION_TIME_ADD_TYPE2_MONTHLY)
        },
        2575: function(e, t, r) {
            "use strict";
            r.r(t);
            var n = r(0),
                a = r.n(n),
                o = r(31),
                c = r(15),
                u = r(1995),
                i = r(214),
                d = r(10),
                l = r(139),
                s = r(1692),
                p = r(141),
                m = r(28),
                f = r(29),
                b = r(69),
                I = r(44),
                E = r(6),
                v = r(1693),
                y = r(84),
                h = r(4),
                O = r(217),
                N = r(1),
                A = r(37),
                _ = r(2280),
                S = r(1747),
                T = r(2018),
                g = r(1782),
                P = r(1707),
                C = r(215),
                R = r(1694),
                j = r(175),
                D = r(78),
                G = r(1781);

            function L(e) {
                return (L = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function w(e) {
                return function(e) {
                    if (Array.isArray(e)) return V(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || x(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function k(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != L(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != L(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == L(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }

            function M(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, a, o, c, u = [],
                            i = !0,
                            d = !1;
                        try {
                            if (o = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                i = !1
                            } else
                                for (; !(i = (n = o.call(r)).done) && (u.push(n.value), u.length !== t); i = !0);
                        } catch (e) {
                            d = !0, a = e
                        } finally {
                            try {
                                if (!i && null != r.return && (c = r.return(), Object(c) !== c)) return
                            } finally {
                                if (d) throw a
                            }
                        }
                        return u
                    }
                }(e, t) || x(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function x(e, t) {
                if (e) {
                    if ("string" == typeof e) return V(e, t);
                    var r = {}.toString.call(e).slice(8, -1);
                    return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? V(e, t) : void 0
                }
            }

            function V(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var U = function(e, t, r, n) {
                    return new(r || (r = Promise))((function(a, o) {
                        function c(e) {
                            try {
                                i(n.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function u(e) {
                            try {
                                i(n.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof r ? t : new r((function(e) {
                                e(t)
                            }))).then(c, u)
                        }
                        i((n = n.apply(e, t || [])).next())
                    }))
                },
                F = function(e) {
                    var t = e.selectedProducts,
                        r = e.onClickAdditionalTerm,
                        o = e.additionalTermCheck,
                        u = e.onClose,
                        l = Object(c.e)().reloadGlobalData,
                        p = Object(g.b)(),
                        m = p.products,
                        f = p.optionProductDetails,
                        I = Object(y.b)(),
                        E = M(Object(n.useState)(t.reduce((function(e, t) {
                            return Object.assign(Object.assign({}, e), k({}, t, !1))
                        }), {
                            noReTrial: !1,
                            endTrial: !1
                        })), 2),
                        v = E[0],
                        h = E[1],
                        N = t.map((function(e) {
                            var t = f.filter((function(t) {
                                return t.productGroupId === e && Object(D.k)(t.subOptionId)
                            }));
                            return {
                                productGroupId: e,
                                optionProduct: t
                            }
                        })),
                        _ = function(e) {
                            return U(void 0, void 0, void 0, regeneratorRuntime.mark((function r() {
                                var n;
                                return regeneratorRuntime.wrap((function(r) {
                                    for (;;) switch (r.prev = r.next) {
                                        case 0:
                                            if (!e) {
                                                r.next = 10;
                                                break
                                            }
                                            return r.prev = 1, j.a.show(), n = t.map((function(e) {
                                                var t;
                                                return null === (t = m.find((function(t) {
                                                    return t.productGroupId === e && "TRIAL" === t.productType
                                                }))) || void 0 === t ? void 0 : t.productId
                                            })), r.next = 6, b.g.applyBasicProduct(n[0], null);
                                        case 6:
                                            l();
                                        case 7:
                                            return r.prev = 7, j.a.hide(), r.finish(7);
                                        case 10:
                                            u(!!e);
                                        case 11:
                                        case "end":
                                            return r.stop()
                                    }
                                }), r, null, [
                                    [1, , 7, 10]
                                ])
                            })))
                        };
                    return a.a.createElement(R.a, null, a.a.createElement(C.a, {
                        className: "ly_common ly_terms_trial"
                    }, a.a.createElement("h3", {
                        className: "tit"
                    }, d.a.t("purchase.product.trial.apply.layer.title")), a.a.createElement("div", {
                        className: "scroller"
                    }, a.a.createElement("p", {
                        className: "desc"
                    }, d.a.t("purchase.product.trial.apply.layer.desc")), a.a.createElement("strong", {
                        className: "sub_title"
                    }, d.a.t("purchase.product.trial.apply.layer.trialproduct")), a.a.createElement("div", {
                        className: "trial_plan"
                    }, a.a.createElement("dl", null, N.map((function(e) {
                        var t = e.productGroupId,
                            r = e.optionProduct;
                        return a.a.createElement(a.a.Fragment, null, a.a.createElement("dt", {
                            className: "title",
                            key: t
                        }, P.d[t]), a.a.createElement("dd", {
                            className: "value"
                        }, (null == r ? void 0 : r.length) > 0 && a.a.createElement(a.a.Fragment, null, d.a.t("purchase.product.trial.apply.layer.option"), " ", ":", " ", r.map((function(e) {
                            return P.a[e.subOptionId]
                        })).reduce((function(e, t) {
                            return e.includes(t) ? e : [].concat(w(e), [t])
                        }), []).join(", "))))
                    }))), a.a.createElement("span", {
                        className: "note"
                    }, d.a.t("purchase.product.trial.apply.layer.functionLimit"))), a.a.createElement("ul", {
                        className: "terms_list"
                    }, N.map((function(e) {
                        var t = e.productGroupId;
                        return a.a.createElement("li", {
                            key: "".concat(t, "_term")
                        }, a.a.createElement(i.e, {
                            label: a.a.createElement("strong", null, a.a.createElement(s.a, {
                                i18nKey: "purchase.product.trial.apply.layer.clause",
                                components: [a.a.createElement(i.b, {
                                    className: "link",
                                    onClick: Object(A.a)((function() {
                                        I.open(Object(G.f)(t))
                                    }))
                                })],
                                values: {
                                    productName: P.d[t]
                                }
                            })),
                            checked: v[t],
                            onChange: function(e) {
                                var n = e.target.checked;
                                O.a.finance.productGroupId !== t || n || r(!1), h(Object.assign(Object.assign({}, v), k({}, t, n)))
                            }
                        }), O.a.finance.productGroupId === t && a.a.createElement("span", {
                            className: "lwds_checkbox_cover indent",
                            onClick: Object(A.a)((function() {
                                return r(!o)
                            }))
                        }, a.a.createElement("input", {
                            type: "checkbox",
                            className: "lwds_checkbox",
                            id: "trial_terms_agree_05",
                            checked: o,
                            onClick: function(e) {
                                return e.preventDefault()
                            }
                        }), a.a.createElement("label", {
                            htmlFor: "trial_terms_agree_05"
                        }, a.a.createElement("a", {
                            href: "#",
                            onClick: function(e) {
                                e.preventDefault()
                            }
                        }, d.a.t("additionalAgree.corpCard")))))
                    })), a.a.createElement("li", null, a.a.createElement(i.e, {
                        label: d.a.t("purchase.product.trial.apply.layer.clause.noReTrial"),
                        checked: v.noReTrial,
                        onChange: function(e) {
                            return h(Object.assign(Object.assign({}, v), {
                                noReTrial: e.target.checked
                            }))
                        }
                    })), a.a.createElement("li", null, a.a.createElement(i.e, {
                        label: d.a.t("purchase.product.trial.apply.layer.clause.endTrial"),
                        checked: v.endTrial,
                        onChange: function(e) {
                            return h(Object.assign(Object.assign({}, v), {
                                endTrial: e.target.checked
                            }))
                        }
                    })))), a.a.createElement("div", {
                        className: "btn_box"
                    }, a.a.createElement(i.d, {
                        label: d.a.t("common.cancel"),
                        onClick: function() {
                            return _(!1)
                        }
                    }), a.a.createElement(i.d, {
                        label: d.a.t("common.confirm"),
                        type: "contained",
                        onClick: function() {
                            return _(!0)
                        },
                        disabled: Object.values(v).some((function(e) {
                            return !e
                        })) || N.some((function(e) {
                            return e.productGroupId === O.a.finance.productGroupId
                        })) && !o
                    })), a.a.createElement("button", {
                        type: "button",
                        className: "btn_close",
                        onClick: function() {
                            return _(!1)
                        }
                    }, d.a.t("common.close"))))
                },
                K = r(21),
                Y = r.n(K),
                H = r(1704),
                B = function(e, t) {
                    var r = e.productGroupId,
                        n = t.filter((function(e) {
                            return e.productGroupId === r
                        })).filter((function(e) {
                            return ["FREE", "PAY"].includes(e.productType)
                        }));
                    if (n.length > 0) {
                        var a = n.reduce((function(e, t) {
                            return e.priceInfo.yearlyPrice < t.priceInfo.yearlyPrice ? e : t
                        }));
                        return Object(H.a)(a.priceInfo.yearlyPrice)
                    }
                },
                W = function(e) {
                    var t = e.productGroup,
                        r = e.products,
                        n = e.onClick,
                        o = e.isPartnerClient,
                        c = void 0 !== o && o,
                        u = e.notFinishedDomainOwnershipCheck,
                        l = void 0 !== u && u,
                        p = Object(y.b)();
                    return a.a.createElement("div", {
                        className: "product_card"
                    }, a.a.createElement("div", {
                        className: "prod_header"
                    }, a.a.createElement("strong", {
                        className: Y()("title", G.a[t.productGroupId])
                    }, t.toString()), a.a.createElement("p", {
                        className: "description"
                    }, Object(G.e)(t.productGroupId))), a.a.createElement("div", {
                        className: "plan_cover"
                    }, a.a.createElement("span", {
                        className: "current"
                    }, a.a.createElement(s.a, {
                        i18nKey: t.productGroupId === O.a.storage.productGroupId ? "purchase.product.card.price.month" : "purchase.product.card.price.memberMonth",
                        components: [a.a.createElement("em", {
                            className: "price"
                        })],
                        values: {
                            planPrice: B(t, r)
                        }
                    })), O.a.storage.productGroupId !== t.productGroupId && a.a.createElement(s.a, {
                        i18nKey: "purchase.product.card.plan.btn",
                        components: [a.a.createElement(i.b, {
                            className: "link_plan",
                            onClick: function() {
                                return p.open(Object(G.d)(t.productGroupId))
                            }
                        })]
                    })), a.a.createElement("div", {
                        className: "spec_cover"
                    }, a.a.createElement("ul", {
                        className: "plan_spec"
                    }, Object(G.c)(t, !1).map((function(e) {
                        return a.a.createElement("li", null, e)
                    })), [O.a.attendance.productGroupId, O.a.payroll.productGroupId, O.a.finance.productGroupId].includes(t.productGroupId) && a.a.createElement("li", {
                        className: "point_blue"
                    }, d.a.t("purchase.product.card.support.applyLimit")), [O.a.storage.productGroupId].includes(t.productGroupId) && a.a.createElement("li", {
                        className: "point_blue"
                    }, d.a.t("purchase.product.card.sharedstorage.applyLimit"))), !c && a.a.createElement("div", {
                        className: "apply_cover"
                    }, a.a.createElement(i.d, {
                        label: d.a.t("purchase.products.paid.apply.btn"),
                        type: "contained",
                        size: "large",
                        onClick: function() {
                            n(t)
                        },
                        disabled: l
                    }))))
                },
                Q = function(e) {
                    var t = e.productGroup,
                        r = e.products,
                        n = e.onTrialButtonClicked,
                        o = e.isPartnerClient,
                        c = e.notFinishedDomainOwnershipCheck,
                        u = void 0 !== c && c,
                        l = Object(y.b)();
                    return a.a.createElement("div", {
                        key: t.productGroupId,
                        className: "product_card"
                    }, a.a.createElement("div", {
                        className: "prod_header"
                    }, a.a.createElement("strong", {
                        className: Y()("title", G.b[t.productGroupId])
                    }, t.toString()), a.a.createElement("p", {
                        className: "description"
                    }, Object(G.e)(t.productGroupId))), a.a.createElement("div", {
                        className: "plan_cover"
                    }, a.a.createElement("span", {
                        className: "current"
                    }, a.a.createElement(s.a, {
                        i18nKey: "purchase.product.card.price",
                        components: [a.a.createElement("em", {
                            className: "price"
                        })],
                        values: {
                            planPrice: 0
                        }
                    })), a.a.createElement("span", {
                        className: "original"
                    }, function(e, t) {
                        var r = e.productGroupId,
                            n = t.filter((function(e) {
                                return e.productGroupId === r
                            })).filter((function(e) {
                                return "PAY" === e.productType
                            })).map((function(e) {
                                return e.priceInfo.yearlyPrice
                            }));
                        return a.a.createElement(s.a, {
                            i18nKey: "purchase.product.card.price.memberMonth",
                            components: [a.a.createElement("em", {
                                className: "price"
                            })],
                            values: {
                                planPrice: n.length > 0 ? Object(H.a)(Math.min.apply(Math, n)) : 0
                            }
                        })
                    }(t, r)), a.a.createElement(s.a, {
                        i18nKey: "purchase.product.card.plan.btn",
                        components: [a.a.createElement(i.b, {
                            className: "link_plan",
                            onClick: function() {
                                return l.open(Object(G.d)(t.productGroupId))
                            }
                        })]
                    })), a.a.createElement("ul", {
                        className: "plan_spec"
                    }, Object(G.c)(t, !0).map((function(e) {
                        return a.a.createElement("li", null, e)
                    })), [O.a.attendance.productGroupId, O.a.payroll.productGroupId, O.a.finance.productGroupId].includes(t.productGroupId) && a.a.createElement("li", {
                        className: "point_blue"
                    }, d.a.t("purchase.product.card.support.applyLimit"))), !o && a.a.createElement("div", {
                        className: "trial_cover"
                    }, a.a.createElement(i.d, {
                        label: d.a.t("purchase.products.plan.trialApply.btn"),
                        className: "lwds_button_contain lwds_size_large",
                        onClick: n,
                        disabled: u
                    })))
                };

            function $(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, a, o, c, u = [],
                            i = !0,
                            d = !1;
                        try {
                            if (o = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                i = !1
                            } else
                                for (; !(i = (n = o.call(r)).done) && (u.push(n.value), u.length !== t); i = !0);
                        } catch (e) {
                            d = !0, a = e
                        } finally {
                            try {
                                if (!i && null != r.return && (c = r.return(), Object(c) !== c)) return
                            } finally {
                                if (d) throw a
                            }
                        }
                        return u
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return J(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? J(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function J(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var z = function(e, t, r, n) {
                    return new(r || (r = Promise))((function(a, o) {
                        function c(e) {
                            try {
                                i(n.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function u(e) {
                            try {
                                i(n.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof r ? t : new r((function(e) {
                                e(t)
                            }))).then(c, u)
                        }
                        i((n = n.apply(e, t || [])).next())
                    }))
                },
                X = function() {
                    var e = Object(l.a)().t,
                        t = Object(o.h)(),
                        r = Object(y.b)(),
                        C = Object(c.e)().data,
                        R = C.partnership,
                        j = C.domainStatusCode,
                        D = m.e.WAIT === j,
                        L = Object(g.b)(),
                        w = L.productGroups,
                        k = L.products,
                        M = L.subscriptions,
                        x = L.optionProductOrders,
                        V = L.reloadData,
                        U = $(Object(n.useState)([]), 2),
                        K = U[0],
                        Y = U[1],
                        H = $(Object(n.useState)(!1), 2),
                        B = H[0],
                        J = H[1],
                        X = $(Object(n.useState)(!1), 2),
                        Z = X[0],
                        q = X[1],
                        ee = $(Object(n.useState)(!1), 2),
                        te = ee[0],
                        re = ee[1],
                        ne = $(Object(n.useState)([]), 2),
                        ae = ne[0],
                        oe = ne[1],
                        ce = $(Object(n.useState)(0), 2),
                        ue = ce[0],
                        ie = ce[1],
                        de = $(Object(n.useState)(!1), 2),
                        le = de[0],
                        se = de[1],
                        pe = Object(n.useContext)(u.a),
                        me = pe.checkSuspendedOverDue,
                        fe = pe.checkDomainStatus,
                        be = Object(S.j)(),
                        Ie = (null == w ? void 0 : w.every((function(e) {
                            return "BEFORE" === e.productStatus
                        }))) ? [O.a.core, O.a.drive, O.a.clovaNote, O.a.approval, O.a.attendance, O.a.payroll, O.a.finance] : null == w ? void 0 : w.filter((function(e) {
                            return "BEFORE" === e.productStatus && e.productGroupId !== O.a.storage.productGroupId
                        })),
                        Ee = null == w ? void 0 : w.filter((function(e) {
                            return "DELETED" === e.productStatus || "USING" !== e.productStatus && O.a.storage.productGroupId === e.productGroupId
                        })),
                        ve = M.some((function(e) {
                            return [h.b.approvalStandard.productId, h.b.approvalTrial.productId].includes(e.productId) && [b.f.ACTIVE, b.f.SUSPENDED_TRIALEND].includes(e.status)
                        })),
                        ye = M.some((function(e) {
                            return [h.b.approvalStandard.productId, h.b.coreLite.productId, h.b.coreStandard.productId, h.b.coreStandardPlus.productId, h.b.driveLite.productId, h.b.driveStandard.productId, h.b.driveStandardPlus.productId].includes(e.productId) && e.status === b.f.ACTIVE
                        }));
                    Object(n.useEffect)((function() {
                        z(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                            var t, r, n, a, o;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.prev = 0, e.next = 3, Promise.all(M.map((function(e) {
                                            return z(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                                var r, n, a;
                                                return regeneratorRuntime.wrap((function(t) {
                                                    for (;;) switch (t.prev = t.next) {
                                                        case 0:
                                                            return t.next = 2, b.g.getRenewal(e.subscriptionId).catch((function() {
                                                                return {
                                                                    data: void 0
                                                                }
                                                            }));
                                                        case 2:
                                                            return r = t.sent.data, t.next = 5, b.g.getOptionProducts(e.subscriptionId);
                                                        case 5:
                                                            return n = t.sent, t.next = 8, b.g.getSubscriptionOrder(e.subscriptionId).catch((function() {}));
                                                        case 8:
                                                            return a = t.sent, t.abrupt("return", {
                                                                productId: e.productId,
                                                                renewal: r,
                                                                optionProducts: n,
                                                                subscriptionOrders: null == a ? void 0 : a.data
                                                            });
                                                        case 10:
                                                        case "end":
                                                            return t.stop()
                                                    }
                                                }), t)
                                            })))
                                        })));
                                    case 3:
                                        return t = e.sent, oe(t), e.next = 7, p.f.getUserCount();
                                    case 7:
                                        r = e.sent, n = r.data, a = n.totalCount, o = n.deletedCount, ie(a - o);
                                    case 12:
                                        return e.prev = 12, se(!0), e.finish(12);
                                    case 15:
                                    case "end":
                                        return e.stop()
                                }
                            }), e, null, [
                                [0, , 12, 15]
                            ])
                        })))
                    }), [M]);
                    var he = function(r) {
                        return z(void 0, void 0, void 0, regeneratorRuntime.mark((function n() {
                            return regeneratorRuntime.wrap((function(n) {
                                for (;;) switch (n.prev = n.next) {
                                    case 0:
                                        if (![h.b.financeTrial.productGroup.productGroupId, h.b.attendanceTrial.productGroup.productGroupId, h.b.payTrial.productGroup.productGroupId].includes(r.productGroupId)) {
                                            n.next = 4;
                                            break
                                        }
                                        if (ve) {
                                            n.next = 4;
                                            break
                                        }
                                        return n.next = 4, Object(I.a)((function(t, n) {
                                            return {
                                                title: e("purchase.product.paid.apply.alert.title", {
                                                    productName: P.d[r.productGroupId]
                                                }),
                                                description: e("purchase.product.paid.apply.support.alert.desc", {
                                                    supportProductName: P.d[r.productGroupId]
                                                }),
                                                onConfirm: n
                                            }
                                        }));
                                    case 4:
                                        if (ye || O.a.storage.productGroupId !== r.productGroupId) {
                                            n.next = 7;
                                            break
                                        }
                                        return n.next = 7, Object(I.a)((function(e, t) {
                                            return {
                                                title: a.a.createElement(s.a, {
                                                    i18nKey: "purchase.products.paid.payinfo.alert.title.storage"
                                                }),
                                                description: a.a.createElement(s.a, {
                                                    i18nKey: "purchase.products.paid.payinfo.alert.desc.storage"
                                                }),
                                                onConfirm: t
                                            }
                                        }));
                                    case 7:
                                        return n.next = 9, be();
                                    case 9:
                                        n.sent && t.push({
                                            pathname: "/billing/apply-product/".concat(r.productGroupId),
                                            state: {
                                                productGroupId: r.productGroupId
                                            }
                                        });
                                    case 11:
                                    case "end":
                                        return n.stop()
                                }
                            }), n)
                        })))
                    };
                    return a.a.createElement(v.c, {
                        breadcrumbs: [{
                            label: e("gnb.purchase_billing")
                        }]
                    }, a.a.createElement(v.b, {
                        className: "upgrade",
                        title: d.a.t("lnb.purchase.product"),
                        guide: "/purchase-management/apply-product/"
                    }, le && a.a.createElement("div", {
                        className: "contents_body"
                    }, R && a.a.createElement("p", {
                        className: "note_partners"
                    }, a.a.createElement(s.a, {
                        i18nKey: "purchase.products.partner.title",
                        components: [a.a.createElement(i.b, {
                            className: "link",
                            onClick: Object(A.a)((function() {
                                r.open("".concat(E.a.NCP_CLOUD_URL, "/mypage/manage/partner"))
                            }))
                        })]
                    })), (null == Ie ? void 0 : Ie.length) > 0 && a.a.createElement(a.a.Fragment, null, a.a.createElement("div", {
                        className: "sub_header"
                    }, a.a.createElement("h4", {
                        className: "sub_title"
                    }, d.a.t("purchase.products.trial.apply.title"))), a.a.createElement("div", {
                        className: "trial_product"
                    }, a.a.createElement("div", {
                        className: "card_cover"
                    }, Object(G.g)(Ie).map((function(t) {
                        return a.a.createElement(Q, {
                            key: "".concat(t.productGroupId, "_trial"),
                            productGroup: new O.a(t.productGroupId),
                            products: k.filter((function(e) {
                                return e.productGroupId === t.productGroupId
                            })),
                            onTrialButtonClicked: function() {
                                return function(t) {
                                    return z(void 0, void 0, void 0, regeneratorRuntime.mark((function n() {
                                        var o;
                                        return regeneratorRuntime.wrap((function(n) {
                                            for (;;) switch (n.prev = n.next) {
                                                case 0:
                                                    return n.next = 2, me();
                                                case 2:
                                                    if (n.t0 = !n.sent, n.t0) {
                                                        n.next = 5;
                                                        break
                                                    }
                                                    n.t0 = !fe();
                                                case 5:
                                                    if (!n.t0) {
                                                        n.next = 7;
                                                        break
                                                    }
                                                    return n.abrupt("return");
                                                case 7:
                                                    if (![O.a.attendance.productGroupId, O.a.payroll.productGroupId, O.a.finance.productGroupId].includes(t.productGroupId) || M.some((function(e) {
                                                            return [h.b.approvalStandard.productId, h.b.approvalTrial.productId].includes(e.productId) && e.status === b.f.ACTIVE
                                                        }))) {
                                                        n.next = 11;
                                                        break
                                                    }
                                                    return o = M.some((function(e) {
                                                        var t = e.productId,
                                                            r = e.status;
                                                        return t === N.c.APP_T && r === b.f.SUSPENDED_TRIALEND
                                                    })), n.next = 11, Object(I.a)((function(e, r) {
                                                        return {
                                                            title: d.a.t("purchase.product.trial.apply.alert.title", {
                                                                productName: P.d[t.productGroupId]
                                                            }),
                                                            description: o ? d.a.t("purchase.product.paid.apply.support.alert.desc", {
                                                                supportProductName: P.d[t.productGroupId]
                                                            }) : d.a.t("purchase.product.trial.apply.support.alert.desc", {
                                                                supportProductName: P.d[t.productGroupId]
                                                            }),
                                                            onConfirm: r
                                                        }
                                                    }));
                                                case 11:
                                                    if (!(ue >= 1e3) || M.some((function(e) {
                                                            return ("MONTHLY" === e.plan || "ANNUAL" === e.plan) && e.status === b.f.ACTIVE
                                                        }))) {
                                                        n.next = 14;
                                                        break
                                                    }
                                                    return n.next = 14, Object(I.a)((function(n, o) {
                                                        return {
                                                            title: d.a.t("purchase.product.trial.apply.alert.title", {
                                                                productName: P.d[t.productGroupId]
                                                            }),
                                                            description: a.a.createElement(s.a, {
                                                                i18nKey: "purchase.product.trial.apply.maxMember.alert.desc"
                                                            }),
                                                            confirmLabel: e("purchase.product.trial.apply.maxMember.alert.comcenter"),
                                                            onConfirm: function() {
                                                                var e = f.a.ENT_LINE_TAIWAN ? "https://tw-support.worksmobile.com/adminInquiry" : "".concat(E.a.CONTACTUS_URL, "/ko/billing");
                                                                r.open(e), o()
                                                            },
                                                            onCancel: o
                                                        }
                                                    }));
                                                case 14:
                                                    Y([t.productGroupId]), J(!0);
                                                case 16:
                                                case "end":
                                                    return n.stop()
                                            }
                                        }), n)
                                    })))
                                }(t)
                            },
                            isPartnerClient: R,
                            notFinishedDomainOwnershipCheck: D
                        })
                    }))), a.a.createElement("div", {
                        className: "btn_cover"
                    }, a.a.createElement("span", {
                        className: "lw_note"
                    }, e("purchase.product.trial.noPay")))), B && K.length > 0 && a.a.createElement(F, {
                        selectedProducts: Object(G.h)(K),
                        onClickAdditionalTerm: function(e) {
                            e ? re(!0) : q(!1)
                        },
                        additionalTermCheck: Z,
                        onClose: function(e) {
                            e ? t.push("/billing/usage-status") : (q(!1), J(!1))
                        }
                    }), te && a.a.createElement(T.a, {
                        onClose: function(e) {
                            q(e), re(!1)
                        }
                    })), (null == Ee ? void 0 : Ee.length) > 0 && a.a.createElement(a.a.Fragment, null, a.a.createElement("div", {
                        className: "sub_header"
                    }, a.a.createElement("h4", {
                        className: "sub_title"
                    }, d.a.t("purchase.products.paid.apply.title"))), a.a.createElement("div", {
                        className: "product_list"
                    }, a.a.createElement("div", {
                        className: "card_cover"
                    }, Object(G.g)(Ee).map((function(e) {
                        return a.a.createElement(W, {
                            key: "".concat(e.productGroupId, "_paid"),
                            productGroup: new O.a(e.productGroupId),
                            products: k.filter((function(t) {
                                return t.productGroupId === e.productGroupId
                            })),
                            onClick: function(e) {
                                return z(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                    return regeneratorRuntime.wrap((function(t) {
                                        for (;;) switch (t.prev = t.next) {
                                            case 0:
                                                return t.next = 2, me();
                                            case 2:
                                                if (t.t0 = t.sent, !t.t0) {
                                                    t.next = 5;
                                                    break
                                                }
                                                t.t0 = fe();
                                            case 5:
                                                if (!t.t0) {
                                                    t.next = 7;
                                                    break
                                                }
                                                he(e);
                                            case 7:
                                            case "end":
                                                return t.stop()
                                        }
                                    }), t)
                                })))
                            },
                            isPartnerClient: R,
                            notFinishedDomainOwnershipCheck: D
                        })
                    }))))), (null == ae ? void 0 : ae.length) > 0 && a.a.createElement(_.a, {
                        title: d.a.t("purchase.products.inUse.title"),
                        data: ae,
                        products: k,
                        subscriptions: M,
                        optionProductOrders: x,
                        onRefresh: function() {
                            return V()
                        },
                        isPartnerClient: R,
                        notFinishedDomainOwnershipCheck: D
                    }))))
                },
                Z = r(2275);

            function q(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, a, o, c, u = [],
                            i = !0,
                            d = !1;
                        try {
                            if (o = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                i = !1
                            } else
                                for (; !(i = (n = o.call(r)).done) && (u.push(n.value), u.length !== t); i = !0);
                        } catch (e) {
                            d = !0, a = e
                        } finally {
                            try {
                                if (!i && null != r.return && (c = r.return(), Object(c) !== c)) return
                            } finally {
                                if (d) throw a
                            }
                        }
                        return u
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return ee(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? ee(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function ee(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var te, re = function(e, t, r, n) {
                    return new(r || (r = Promise))((function(a, o) {
                        function c(e) {
                            try {
                                i(n.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function u(e) {
                            try {
                                i(n.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof r ? t : new r((function(e) {
                                e(t)
                            }))).then(c, u)
                        }
                        i((n = n.apply(e, t || [])).next())
                    }))
                },
                ne = function() {
                    var e = Object(o.h)(),
                        t = q(Object(n.useState)([]), 2),
                        r = t[0],
                        c = t[1];
                    return Object(n.useEffect)((function() {
                        re(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                            var t, r, n, a;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.t0 = Promise, e.next = 3, b.g.getProductGroups();
                                    case 3:
                                        return e.t1 = e.sent.filter((function(e) {
                                            return e.productGroupId !== h.e.WHALESPACE
                                        })), e.t2 = [e.t1], e.next = 7, e.t0.all.call(e.t0, e.t2);
                                    case 7:
                                        t = e.sent, r = q(t, 1), n = r[0], a = n.filter((function(e) {
                                            return "DELETED" === e.productStatus && e.productGroupId !== O.a.storage.productGroupId
                                        })).map((function(e) {
                                            return e.productGroupId
                                        })), c(a);
                                    case 12:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    }), []), a.a.createElement(a.a.Fragment, null, a.a.createElement("div", {
                        className: "lwds_empty_nofunc"
                    }, a.a.createElement("strong", {
                        className: "lwds_empty_title"
                    }, d.a.t("purchase.products.finish.title")), a.a.createElement("p", {
                        className: "lwds_empty_desc"
                    }, d.a.t("purchase.products.finish.desc")), a.a.createElement("i", {
                        className: "lwds_icon_nofunc"
                    }), a.a.createElement(s.a, {
                        i18nKey: "purchase.products.finish.usingProduct.btn",
                        components: [a.a.createElement(i.b, {
                            className: "lwds_empty_link",
                            onClick: Object(A.a)((function() {
                                e.push("/billing/usage-status")
                            }))
                        })]
                    })), r.length > 0 && a.a.createElement(a.a.Fragment, null, a.a.createElement("div", {
                        className: "sub_header"
                    }, a.a.createElement("h4", {
                        className: "sub_title"
                    }, d.a.t("purchase.products.finish.recProduct.title"))), a.a.createElement(Z.a, {
                        data: r
                    })))
                },
                ae = function(e) {
                    var t = e.navigator,
                        r = Object(g.b)().step;
                    return a.a.createElement("div", {
                        className: "step_navigator"
                    }, a.a.createElement("ul", null, t.map((function(e) {
                        return a.a.createElement("li", {
                            className: Y()({
                                current: r === e.step,
                                passed: r > e.step
                            }),
                            key: e.step
                        }, e.label)
                    }))))
                },
                oe = r(7),
                ce = r.n(oe),
                ue = r(140),
                ie = r(52),
                de = r(2054),
                le = function(e) {
                    var t, r = e.optionProductId,
                        n = e.price;
                    switch (r) {
                        case h.d.COC:
                        case h.d.RECORDING_TRANS_SUMMARY_ONCE_CHARGE:
                        case h.d.RECORDING_TRANS_SUMMARY_MONTHLY_CHARGE:
                        case h.d.TRANSITION_TIME_ADD_TYPE1_ONCE:
                        case h.d.TRANSITION_TIME_ADD_TYPE1_MONTHLY:
                        case h.d.TRANSITION_TIME_ADD_TYPE2_ONCE:
                        case h.d.TRANSITION_TIME_ADD_TYPE2_MONTHLY:
                            t = "purchase.products.option.unitPrice.pieces";
                            break;
                        case h.d.TXI:
                            t = "purchase.products.option.unitPrice.times";
                            break;
                        default:
                            t = "purchase.products.option.unitPrice.user"
                    }
                    return a.a.createElement("div", {
                        className: "price_cover"
                    }, a.a.createElement(s.a, {
                        i18nKey: t,
                        components: [a.a.createElement("em", {
                            className: "price"
                        })],
                        values: {
                            unitPrice: Object(H.a)(n)
                        }
                    }))
                };

            function se(e) {
                return (se = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function pe(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != se(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != se(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == se(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            var me = (pe(te = {}, h.d.ACV5, d.a.t("purchase.products.collabo.mailArchiving.desc")), pe(te, h.d.ACV4, d.a.t("purchase.products.collabo.msgArchiving.desc")), pe(te, h.d.OCE1, d.a.t("purchase.products.drive.coEdit.desc")), pe(te, h.d.OCE2, d.a.t("purchase.products.drive.coEdit.desc")), pe(te, h.d.RECORDING_TRANS_SUMMARY_ONCE_CHARGE, d.a.t("clovanote.option.onetime.desc")), pe(te, h.d.RECORDING_TRANS_SUMMARY_MONTHLY_CHARGE, d.a.t("clovanote.option.monthly.desc")), pe(te, h.d.TRANSITION_TIME_ADD_TYPE1_ONCE, d.a.t("ainote.option.desc")), pe(te, h.d.TRANSITION_TIME_ADD_TYPE1_MONTHLY, d.a.t("ainote.option.monthly.desc")), pe(te, h.d.TXI, d.a.t("purchase.products.support.eTaxInvoice.desc")), pe(te, h.d.PLG, d.a.t("purchase.products.support.pledge.desc")), pe(te, h.d.RSV, d.a.t("purchase.products.support.reserv.desc")), pe(te, h.d.COC, d.a.t("purchase.products.support.corpCardLinkage.desc")), te),
                fe = r(1736),
                be = function(e) {
                    var t = e.value,
                        r = e.onChangeValue,
                        n = e.unit,
                        o = e.placeholder,
                        c = e.max,
                        u = e.maxLength,
                        i = e.disabled;
                    return a.a.createElement("div", {
                        className: "lwds_tf_cover",
                        style: {
                            width: "100px"
                        }
                    }, a.a.createElement("input", {
                        type: "text",
                        className: "lwds_input",
                        placeholder: o,
                        maxLength: u,
                        value: t,
                        onChange: function(e) {
                            var t = e.target.value;
                            /^\d*$/.test(t) && (t.startsWith("0") && "0" !== t || u && t.length > u || "" !== t && c && Number(t) > c || r(t))
                        },
                        disabled: i
                    }), a.a.createElement("span", {
                        className: "unit"
                    }, n))
                },
                Ie = function(e) {
                    var t = function(e, t) {
                        switch (e) {
                            case h.d.OCE1:
                            case h.d.OCE2:
                                return a.a.createElement(s.a, {
                                    i18nKey: "purchase.products.drive.coEdit.tooltip"
                                });
                            case h.d.COC:
                                return a.a.createElement(s.a, {
                                    i18nKey: "purchase.products.support.corpCardLinkage.tooltip"
                                });
                            case h.d.RECORDING_TRANS_SUMMARY_ONCE_CHARGE:
                            case h.d.TRANSITION_TIME_ADD_TYPE1_ONCE:
                                return a.a.createElement(a.a.Fragment, null, a.a.createElement(s.a, {
                                    i18nKey: "clovanote.option.onetime.tip1"
                                }), " ", a.a.createElement(s.a, {
                                    i18nKey: "clovanote.option.onetime.tip2"
                                }));
                            case h.d.RECORDING_TRANS_SUMMARY_MONTHLY_CHARGE:
                            case h.d.TRANSITION_TIME_ADD_TYPE1_MONTHLY:
                                return a.a.createElement(a.a.Fragment, null, a.a.createElement(s.a, {
                                    i18nKey: "clovanote.option.monthly.tip1"
                                }), " ", a.a.createElement(s.a, {
                                    i18nKey: "clovanote.option.monthly.tip2"
                                }));
                            case h.d.DRIVE:
                                return t === h.g.DRIVE ? null : a.a.createElement(s.a, {
                                    i18nKey: "purchase.products.plan.desc.driveOptionTooltip"
                                });
                            default:
                                return null
                        }
                    }(e.optionProductId, e.subOptionId);
                    return t ? a.a.createElement(i.c, null, a.a.createElement(i.c.Message, null, t)) : null
                };

            function Ee(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, a, o, c, u = [],
                            i = !0,
                            d = !1;
                        try {
                            if (o = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                i = !1
                            } else
                                for (; !(i = (n = o.call(r)).done) && (u.push(n.value), u.length !== t); i = !0);
                        } catch (e) {
                            d = !0, a = e
                        } finally {
                            try {
                                if (!i && null != r.return && (c = r.return(), Object(c) !== c)) return
                            } finally {
                                if (d) throw a
                            }
                        }
                        return u
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return ve(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? ve(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function ve(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var ye = function(e) {
                    var t, r, o, c, u, i = e.optionProductDetail,
                        s = e.onSelect,
                        p = e.disabled,
                        m = e.selected,
                        f = e.buttonName,
                        b = e.unavailableBeforeSelect,
                        E = e.reservation,
                        v = void 0 !== E && E,
                        y = e.status,
                        O = Object(l.a)().t,
                        N = new de.a(i.optionProductId, i.subOptionId),
                        A = Object(g.b)(),
                        _ = A.selectedBasicProduct,
                        S = A.optionProductOrders,
                        T = A.optionProducts,
                        P = (null !== (c = null !== (r = null === (t = null == S ? void 0 : S.find((function(e) {
                            return e.optionProductId === i.optionProductId
                        }))) || void 0 === t ? void 0 : t.itemCount) && void 0 !== r ? r : null === (o = T.find((function(e) {
                            return e.optionProductId === i.optionProductId
                        }))) || void 0 === o ? void 0 : o.itemCount) && void 0 !== c ? c : "").toString(),
                        C = Ee(Object(n.useState)(P), 2),
                        R = C[0],
                        j = C[1];
                    return Object(n.useEffect)((function() {
                        (ce.a.isEmpty(_) || P) && j(P)
                    }), [_, P]), a.a.createElement("div", {
                        className: Y()("plan_card", {
                            selected: m,
                            unavailable: p,
                            using: "USING" === y || v
                        })
                    }, a.a.createElement("div", {
                        className: "head"
                    }, a.a.createElement("span", {
                        className: Y()("thumbnail", G.a[N.optionProductId])
                    }), a.a.createElement("strong", {
                        className: "plan_name"
                    }, N.toString()), a.a.createElement(Ie, {
                        optionProductId: N.optionProductId
                    }), "TRIAL" === y && a.a.createElement("span", {
                        className: "badge blue"
                    }, d.a.t("purchase.products.trial.tag")), a.a.createElement("p", {
                        className: "description"
                    }, me[N.optionProductId]), Object(fe.b)(N.optionProductId) && a.a.createElement(be, {
                        value: R,
                        onChangeValue: function(e) {
                            m && s(N.optionProductId, N.subOptionId), j(e)
                        },
                        unit: O("ainote.option.count"),
                        max: 999,
                        maxLength: 3,
                        placeholder: "0",
                        disabled: b || Boolean(p)
                    })), a.a.createElement(le, {
                        optionProductId: N.optionProductId,
                        price: i.priceInfo.monthlyPrice
                    }), a.a.createElement("div", {
                        className: "pick_btn_cover"
                    }, a.a.createElement("button", {
                        type: "button",
                        className: Y()("btn_pick_plan", {
                            on: m,
                            unavailable: b && !p,
                            disabled: p
                        }),
                        onClick: function() {
                            var e, t;
                            if (!p && (Object(fe.d)(null === (e = N.productGroup) || void 0 === e ? void 0 : e.productGroupId) || !b)) {
                                if (Object(fe.d)(null === (t = N.productGroup) || void 0 === t ? void 0 : t.productGroupId) && b) return Object(I.c)({
                                    type: "alert",
                                    title: i.productGroupId === h.e.APPROVAL ? O("purchase.products.support.dependency.alert") : O("purchase.products.support.dependency.alert.finance"),
                                    onConfirm: I.c.close
                                });
                                if (Object(fe.b)(N.optionProductId) && (!R || "0" === R)) return Object(I.c)({
                                    type: "alert",
                                    title: O("option.count.error.alert", {
                                        optionProductName: N.toString()
                                    }),
                                    description: O("option.count.error.desc"),
                                    onConfirm: I.c.close
                                });
                                m && j(""), s(N.optionProductId, N.subOptionId, R || void 0)
                            }
                        },
                        disabled: !Object(fe.d)(null === (u = N.productGroup) || void 0 === u ? void 0 : u.productGroupId) && b && !p
                    }, f)))
                },
                he = function(e) {
                    var t, r, n, o = e.product,
                        c = e.planPeriod,
                        u = e.onSelect,
                        i = e.popular,
                        p = void 0 !== i && i,
                        m = e.disabled,
                        f = void 0 !== m && m,
                        b = e.selected,
                        I = void 0 !== b && b,
                        E = e.buttonName,
                        v = e.reservation,
                        y = void 0 !== v && v,
                        O = e.status,
                        N = e.children,
                        A = Object(l.a)().t;
                    return a.a.createElement("div", {
                        className: Y()("plan_card", {
                            selected: I,
                            unavailable: f,
                            using: "USING" === O || y
                        })
                    }, a.a.createElement("div", {
                        className: "head"
                    }, a.a.createElement("strong", {
                        className: "plan_name"
                    }, P.b[o.productId]), "TRIAL" === O && a.a.createElement("span", {
                        className: "badge blue"
                    }, A("purchase.products.trial.tag")), "BEFORE" === O && a.a.createElement("span", {
                        className: "badge green"
                    }, A("purchase.products.trialAvailable.tag")), p && a.a.createElement("span", {
                        className: "popular_plan"
                    }, A("purchase.products.recommend"))), a.a.createElement("div", {
                        className: "price_cover"
                    }, a.a.createElement("em", {
                        className: "price"
                    }, A("purchase.products.panel.unitPrice", {
                        price: Object(H.a)("MONTHLY" === c ? null === (t = o.priceInfo) || void 0 === t ? void 0 : t.monthlyPrice : null === (r = o.priceInfo) || void 0 === r ? void 0 : r.yearlyPrice)
                    })), a.a.createElement("span", {
                        className: "description"
                    }, function(e, t) {
                        switch (e) {
                            case "FREE":
                                return d.a.t("purchase.products.collabo.free.price.desc");
                            case "PAY":
                                return h.e.NOTE === o.productGroupId ? a.a.createElement(s.a, {
                                    i18nKey: "YEARLY" === t ? "purchase.products.price.common.annual.desc.domain" : "purchase.products.price.common.monthly.desc.domain",
                                    components: [a.a.createElement("span", {
                                        className: "text_weak"
                                    })]
                                }) : a.a.createElement(s.a, {
                                    i18nKey: "YEARLY" === t ? "purchase.products.price.common.annual.desc" : "purchase.products.price.common.monthly.desc",
                                    components: [a.a.createElement("span", {
                                        className: "text_weak"
                                    })]
                                });
                            default:
                                return ""
                        }
                    }(o.productType, c))), a.a.createElement("div", {
                        className: "pick_btn_cover"
                    }, a.a.createElement("button", {
                        type: "button",
                        className: Y()("btn_pick_plan", {
                            on: I,
                            disabled: f
                        }),
                        onClick: function() {
                            f || u(o.productId)
                        }
                    }, E)), a.a.createElement("ul", {
                        className: "plan_spec"
                    }, null === (n = fe.a[o.productId]) || void 0 === n ? void 0 : n.map((function(e, t) {
                        return a.a.createElement("li", {
                            key: o.productId + t,
                            className: [h.b.coreStandard.productId, h.b.coreStandardPlus.productId].includes(o.productId) && t === fe.a[o.productId].length - 1 ? "point_blue" : ""
                        }, A(e))
                    }))), N)
                },
                Oe = r(1709),
                Ne = r(2101);

            function Ae(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, a, o, c, u = [],
                            i = !0,
                            d = !1;
                        try {
                            if (o = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                i = !1
                            } else
                                for (; !(i = (n = o.call(r)).done) && (u.push(n.value), u.length !== t); i = !0);
                        } catch (e) {
                            d = !0, a = e
                        } finally {
                            try {
                                if (!i && null != r.return && (c = r.return(), Object(c) !== c)) return
                            } finally {
                                if (d) throw a
                            }
                        }
                        return u
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return _e(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? _e(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function _e(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var Se, Te = function(e) {
                var t, r = e.shareStorage,
                    o = e.products,
                    c = e.currentProduct,
                    u = e.currentSubscription,
                    d = Object(l.a)().t,
                    p = Object(g.b)(),
                    m = p.products,
                    f = p.selectedBasicProduct,
                    b = p.setSelectedBasicProduct,
                    I = p.planPeriod,
                    E = Ae(Object(n.useState)(f.length > 0 ? f[0].productId : (null == c ? void 0 : c.productId) || h.b.storage1T.productId), 2),
                    v = E[0],
                    y = E[1];
                return Object(n.useEffect)((function() {
                    c && y(c.productId)
                }), [c]), a.a.createElement("div", {
                    className: Y()("plan_card wide_card", {
                        unavailable: v === (null == c ? void 0 : c.productId),
                        selected: f.some((function(e) {
                            return e.productId === v
                        }))
                    })
                }, a.a.createElement("div", {
                    className: "head"
                }, a.a.createElement("strong", {
                    className: "plan_name"
                }, d("gsaas.product.sstg"))), a.a.createElement("div", {
                    className: "price_cover"
                }, a.a.createElement("em", {
                    className: "price"
                }, d("purchase.products.panel.unitPrice", {
                    price: Object(H.a)(null === (t = m.find((function(e) {
                        return v === e.productId
                    }))) || void 0 === t ? void 0 : t.priceInfo["YEARLY" === I ? "yearlyPrice" : "monthlyPrice"])
                }))), a.a.createElement("div", {
                    className: "pick_btn_cover"
                }, a.a.createElement("button", {
                    type: "button",
                    className: Y()("btn_pick_plan", {
                        on: f.some((function(e) {
                            return e.productId === v
                        }))
                    }),
                    onClick: function() {
                        v !== (null == c ? void 0 : c.productId) && b((function(e) {
                            return e.some((function(e) {
                                return e.productId === v
                            })) ? [] : (e.some((function(e) {
                                return e.productId === v && e.planPeriod !== I
                            })), [{
                                productId: v,
                                planPeriod: I
                            }])
                        }))
                    },
                    disabled: v === (null == c ? void 0 : c.productId)
                }, v === (null == c ? void 0 : c.productId) ? d("purchase.products.plan.unable.btn") : f.some((function(e) {
                    return e.productId === v
                })) ? d("purchase.products.plan.selected.btn") : d("purchase.products.plan.select.active.btn"))), a.a.createElement("ul", {
                    className: "plan_spec"
                }, a.a.createElement("li", null, d("purchase.product.card.sharedstorage.desc1")), a.a.createElement("li", null, d("purchase.product.card.sharedstorage.applyLimit"))), a.a.createElement("div", {
                    className: "storage_status"
                }, a.a.createElement("div", {
                    className: "usage"
                }, a.a.createElement("strong", null, d("purchase.products.sharedStorage.usageTitle")), r ? a.a.createElement(a.a.Fragment, null, a.a.createElement(s.a, {
                    i18nKey: r.usedQuota >= Ne.a ? "purchase.products.sharedStorage.usage2" : "purchase.products.sharedStorage.usageGB2",
                    values: {
                        n: Object(Oe.g)(r.usedQuota, r.usedQuota >= Ne.a ? "TB" : "GB")
                    },
                    components: [a.a.createElement("span", {
                        key: "0",
                        className: r.usedQuota / r.totalQuota >= .8 ? "point_red" : ""
                    })]
                }), r.usedQuota / r.totalQuota >= .8 && a.a.createElement(i.c, {
                    icon: a.a.createElement(i.b, {
                        className: "ico_warn_tip"
                    })
                }, a.a.createElement(i.c.Message, null, d("usagestatus.common.sstg.tooltip"))), " / ", a.a.createElement(s.a, {
                    i18nKey: r.totalQuota >= Ne.a ? "purchase.products.sharedStorage.usage2" : "purchase.products.sharedStorage.usageGB2",
                    values: {
                        n: Object(Oe.g)(r.totalQuota, r.totalQuota >= Ne.a ? "TB" : "GB")
                    },
                    components: [a.a.createElement("span", {
                        key: "0",
                        className: "total"
                    })]
                })) : a.a.createElement(s.a, {
                    i18nKey: "purchase.products.sharedStorage.usageGB",
                    values: {
                        N: "-"
                    },
                    components: [a.a.createElement("strong", {
                        key: "0"
                    })]
                })), a.a.createElement(i.p, {
                    options: o.map((function(e) {
                        return {
                            id: e.productId,
                            label: c && c.productId === e.productId && ("MONTHLY" === I ? "MONTHLY" === (null == u ? void 0 : u.plan) : "ANNUAL" === (null == u ? void 0 : u.plan)) ? "".concat(P.b[e.productId], " (").concat(d("purchase.products.plan.inuse.tag"), ")") : P.b[e.productId],
                            disabled: c && e.productGrade < c.productGrade
                        }
                    })),
                    selectedId: v,
                    onSelect: function(e) {
                        b((function(t) {
                            return t.every((function(t) {
                                return t.productId !== e.id
                            })) ? [] : t
                        })), y(e.id)
                    }
                })))
            };

            function ge(e) {
                return (ge = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function Pe(e) {
                return function(e) {
                    if (Array.isArray(e)) return je(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || Re(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Ce(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, a, o, c, u = [],
                            i = !0,
                            d = !1;
                        try {
                            if (o = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                i = !1
                            } else
                                for (; !(i = (n = o.call(r)).done) && (u.push(n.value), u.length !== t); i = !0);
                        } catch (e) {
                            d = !0, a = e
                        } finally {
                            try {
                                if (!i && null != r.return && (c = r.return(), Object(c) !== c)) return
                            } finally {
                                if (d) throw a
                            }
                        }
                        return u
                    }
                }(e, t) || Re(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Re(e, t) {
                if (e) {
                    if ("string" == typeof e) return je(e, t);
                    var r = {}.toString.call(e).slice(8, -1);
                    return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? je(e, t) : void 0
                }
            }

            function je(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }

            function De(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != ge(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != ge(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == ge(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            var Ge = function(e, t, r, n) {
                    return new(r || (r = Promise))((function(a, o) {
                        function c(e) {
                            try {
                                i(n.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function u(e) {
                            try {
                                i(n.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof r ? t : new r((function(e) {
                                e(t)
                            }))).then(c, u)
                        }
                        i((n = n.apply(e, t || [])).next())
                    }))
                },
                Le = [h.f.COR_STD, h.f.DRV_STD_P, h.f.APP_STD, h.f.CNT_TM],
                we = [O.a.approval.productGroupId, O.a.attendance.productGroupId, O.a.payroll.productGroupId, O.a.finance.productGroupId],
                ke = (De(Se = {}, O.a.approval.productGroupId, 0), De(Se, O.a.attendance.productGroupId, 1), De(Se, O.a.payroll.productGroupId, 2), De(Se, O.a.finance.productGroupId, 3), Se),
                Me = [h.g.ACV400, h.g.ACV500, h.g.PLG00, h.g.RSV00, h.g.COC00],
                xe = function(e) {
                    var t, r = e.productGroup,
                        c = Object(l.a)().t,
                        u = Object(o.h)(),
                        p = Ce(Object(n.useState)(!1), 2),
                        m = p[0],
                        f = p[1],
                        E = Ce(Object(n.useState)(null), 2),
                        v = E[0],
                        y = E[1],
                        N = Ce(Object(n.useState)(!1), 2),
                        A = N[0],
                        _ = N[1],
                        C = Ce(Object(n.useState)(!1), 2),
                        R = C[0],
                        G = C[1],
                        L = Object(g.b)(),
                        w = L.productGroups,
                        k = L.products,
                        M = L.optionProductDetails,
                        x = L.subscriptions,
                        V = L.subscriptionOrders,
                        U = L.optionProductOrders,
                        K = L.selectedBasicProduct,
                        Y = L.setSelectedBasicProduct,
                        H = L.selectedOptionProduct,
                        B = L.setSelectedOptionProduct,
                        W = L.planPeriod,
                        Q = L.setPlanPeriod,
                        $ = L.isFetching,
                        J = k.filter((function(e) {
                            return e.productGroupId === r.productGroupId
                        })),
                        z = Object(fe.d)(r.productGroupId) ? M.filter((function(e) {
                            return Object(fe.d)(e.productGroupId)
                        })) : M.filter((function(e) {
                            return e.productGroupId === r.productGroupId
                        })),
                        X = J.find((function(e) {
                            return t = x.find((function(t) {
                                return t.productId === e.productId
                            }))
                        })),
                        Z = "TRIAL" === (null == t ? void 0 : t.plan) && (null == t ? void 0 : t.status) === b.f.ACTIVE,
                        q = "TRIAL" === (null == t ? void 0 : t.plan) && (null == t ? void 0 : t.status) === b.f.SUSPENDED_TRIALEND,
                        ee = (null == t ? void 0 : t.planEndDate) && Math.ceil(ue.DateTime.fromFormat(t.planEndDate, "yyyy-MM-dd").diffNow().as("days")),
                        te = x.some((function(e) {
                            return [h.b.approvalStandard.productId, h.b.approvalTrial.productId].includes(e.productId) && e.status === b.f.ACTIVE
                        })),
                        re = Ce(Object(n.useState)(), 2),
                        ne = re[0],
                        ae = re[1],
                        oe = M.some((function(e) {
                            var t = e.productGroupId,
                                n = e.productStatus;
                            return t === r.productGroupId && "USING" === n
                        })),
                        de = U.some((function(e) {
                            var t = e.optionProductId,
                                n = e.type;
                            return Object(D.a)(t) === r.productGroupId && n !== b.c.CANCEL
                        }));
                    Object(n.useEffect)((function() {
                        if (r.productGroupId === O.a.storage.productGroupId) try {
                            j.a.show(), b.g.getShareStorage().then((function(e) {
                                var t = e.data,
                                    r = t.usedQuota,
                                    n = t.totalQuota;
                                ae({
                                    totalQuota: n,
                                    usedQuota: r
                                })
                            }))
                        } catch (e) {
                            ae({
                                totalQuota: 0,
                                usedQuota: 0
                            })
                        } finally {
                            j.a.hide()
                        }
                    }), [r.productGroupId]), Object(n.useEffect)((function() {
                        if ("TRIAL" !== (null == t ? void 0 : t.plan) && (null == t ? void 0 : t.status) === b.f.ACTIVE) {
                            var e = t.productId,
                                n = J.find((function(t) {
                                    return t.productId === e
                                }));
                            n && J.some((function(e) {
                                return e.productGrade >= (null == n ? void 0 : n.productGrade)
                            })) && "FREE" !== t.plan && (Q("MONTHLY" === t.plan ? "MONTHLY" : "YEARLY"), f(!Object(fe.d)(r.productGroupId)))
                        }
                    }), [X]);
                    var le = function(e) {
                            return V.some((function(t) {
                                return t.productId === e.productId
                            })) ? d.a.t("purchase.products.plan.scheduled.btn") : (null == K ? void 0 : K.some((function(t) {
                                return t.productId === e.productId
                            }))) ? d.a.t("purchase.products.plan.selected.btn") : x.some((function(t) {
                                return t.productId === e.productId && t.status === b.f.ACTIVE
                            })) ? d.a.t("purchase.products.plan.inuse.btn") : te || (null == K ? void 0 : K.some((function(e) {
                                return e.productId === h.b.approvalStandard.productId
                            }))) || ![h.b.attendanceStandard.productId, h.b.payStandard.productId, h.b.financeStandard.productId].includes(e.productId) || !w.some((function(e) {
                                return e.productGroupId === r.productGroupId && "DELETED" === e.productStatus
                            })) || w.some((function(t) {
                                return t.productGroupId === e.productGroupId && "BEFORE" === t.productStatus
                            })) ? w.some((function(t) {
                                return t.productGroupId === e.productGroupId && "BEFORE" === t.productStatus
                            })) ? d.a.t("purchase.products.plan.trialApply.btn") : d.a.t("purchase.products.plan.select.active.btn") : d.a.t("purchase.products.plan.unable.btn")
                        },
                        se = function(e) {
                            return X && "PAY" === X.productType && e.productGrade < (null == X ? void 0 : X.productGrade) ? d.a.t("purchase.products.plan.unable.btn") : "FREE" === e.productType && ee && ee > 0 ? d.a.t("purchase.products.plan.trial.unable.btn") : e.productId === (null == X ? void 0 : X.productId) ? d.a.t("purchase.products.plan.inuse.btn") : K.some((function(t) {
                                return t.productId === e.productId
                            })) ? d.a.t("purchase.products.plan.selected.btn") : d.a.t("purchase.products.plan.select.active.btn")
                        },
                        pe = function(e) {
                            return Object(fe.d)(e.productGroupId) && !x.some((function(t) {
                                var r = t.productId;
                                return Object(fe.d)(Object(D.a)(r)) && e.availableProductIds.includes(r)
                            })) && K.length > 0 && K.every((function(t) {
                                var r = t.productId;
                                return !e.availableProductIds.includes(r)
                            })) || !Object(fe.d)(e.productGroupId) && (K.some((function(e) {
                                return e.productId === h.b.coreFree.productId
                            })) || K.length > 0 && K.every((function(t) {
                                var r = t.productId;
                                return !e.availableProductIds.includes(r)
                            })))
                        },
                        me = function(e) {
                            return 0 === K.length && e.availableProductIds.filter((function(e) {
                                return !Object(D.k)(e)
                            })).every((function(e) {
                                return !x.some((function(t) {
                                    var r = t.productId,
                                        n = t.status;
                                    return r === e && n === b.f.ACTIVE
                                }))
                            })) || K.length > 0 && e.availableProductIds.filter((function(e) {
                                return !Object(D.k)(e)
                            })).every((function(e) {
                                return !x.some((function(t) {
                                    var r = t.productId,
                                        n = t.status;
                                    return r === e && n === b.f.ACTIVE
                                })) && !K.some((function(t) {
                                    return t.productId === e
                                }))
                            }))
                        },
                        be = function(e) {
                            return Object(fe.d)(e.productGroupId) && U.some((function(t) {
                                return t.optionProductId === e.optionProductId && t.type !== b.c.CANCEL
                            })) ? d.a.t("purchase.products.plan.scheduled.btn") : Object(fe.d)(e.productGroupId) && me(e) ? c("purchase.products.plan.select.active.btn") : pe(e) ? d.a.t("purchase.products.plan.unable.btn") : "USING" === e.productStatus ? d.a.t("purchase.products.plan.inuse.btn") : (null == H ? void 0 : H.some((function(t) {
                                return t.optionProductId === e.optionProductId && t.subOptionId === e.subOptionId
                            }))) ? d.a.t("purchase.products.plan.selected.btn") : d.a.t("purchase.products.plan.select.active.btn")
                        };
                    return !J.length || $ || O.a.storage.productGroupId === r.productGroupId && !ne ? null : a.a.createElement(a.a.Fragment, null, a.a.createElement("div", {
                        className: "sub_header"
                    }, a.a.createElement("h4", {
                        className: "sub_title"
                    }, d.a.t("monthly.table.type.plan")), a.a.createElement("div", {
                        className: "plan_period"
                    }, a.a.createElement("span", {
                        className: "lwds_toggle_cover"
                    }, a.a.createElement("input", {
                        type: "checkbox",
                        className: "lwds_toggle",
                        id: "toggle_checked",
                        checked: "YEARLY" === W,
                        onChange: function() {
                            Q((function(e) {
                                return "MONTHLY" === e ? "YEARLY" : "MONTHLY"
                            }))
                        },
                        disabled: m
                    }), a.a.createElement("label", {
                        htmlFor: "toggle_checked"
                    }, "MONTHLY" === W ? d.a.t("purchase.products.contract.monthly") : d.a.t("purchase.products.contract.annual")), a.a.createElement("span", {
                        className: "unchecked_value"
                    }, d.a.t("purchase.products.contract.monthly")), a.a.createElement("span", {
                        className: "checked_value"
                    }, d.a.t("purchase.products.contract.annual"), a.a.createElement("span", {
                        className: "bubble_sale"
                    }, d.a.t("purchase.products.plan.discount", {
                        discountRate: 20
                    })))))), a.a.createElement("div", {
                        className: "plan_list_cover"
                    }, O.a.storage.productGroupId === r.productGroupId ? a.a.createElement(Te, {
                        shareStorage: ne,
                        products: J,
                        currentProduct: X,
                        currentSubscription: t
                    }) : a.a.createElement(a.a.Fragment, null, we.includes(r.productGroupId) ? k.filter((function(e) {
                        return we.includes(e.productGroupId) && "TRIAL" !== e.productType
                    })).sort((function(e, t) {
                        var r, n;
                        return (null !== (r = ke[e.productGroupId]) && void 0 !== r ? r : -1) - (null !== (n = ke[t.productGroupId]) && void 0 !== n ? n : 0)
                    })).map((function(e, t) {
                        return a.a.createElement(he, {
                            key: e.productId,
                            product: e,
                            planPeriod: W,
                            onSelect: function(t) {
                                return Ge(void 0, void 0, void 0, regeneratorRuntime.mark((function r() {
                                    var n;
                                    return regeneratorRuntime.wrap((function(r) {
                                        for (;;) switch (r.prev = r.next) {
                                            case 0:
                                                if (!w.some((function(t) {
                                                        return t.productGroupId === e.productGroupId && "BEFORE" === t.productStatus
                                                    }))) {
                                                    r.next = 7;
                                                    break
                                                }
                                                if (![O.a.attendance.productGroupId, O.a.payroll.productGroupId, O.a.finance.productGroupId].includes(Object(D.a)(t)) || x.some((function(e) {
                                                        return [h.b.approvalStandard.productId, h.b.approvalTrial.productId].includes(e.productId) && e.status === b.f.ACTIVE
                                                    }))) {
                                                    r.next = 5;
                                                    break
                                                }
                                                return n = x.some((function(e) {
                                                    var t = e.productId,
                                                        r = e.status;
                                                    return t === h.f.APP_T && r === b.f.SUSPENDED_TRIALEND
                                                })), r.next = 5, Object(I.a)((function(e, r) {
                                                    return {
                                                        title: d.a.t("purchase.product.trial.apply.alert.title", {
                                                            productName: P.d[Object(D.a)(t)]
                                                        }),
                                                        description: n ? d.a.t("purchase.product.paid.apply.support.alert.desc", {
                                                            supportProductName: P.d[Object(D.a)(t)]
                                                        }) : d.a.t("purchase.product.trial.apply.support.alert.desc", {
                                                            supportProductName: P.d[Object(D.a)(t)]
                                                        }),
                                                        onConfirm: r
                                                    }
                                                }));
                                            case 5:
                                                return y(Object(D.a)(t)), r.abrupt("return");
                                            case 7:
                                                Y((function(e) {
                                                    if (e.some((function(e) {
                                                            return e.productId === t
                                                        }))) {
                                                        if (t === h.b.approvalStandard.productId) return B([]), [];
                                                        var r = e.filter((function(e) {
                                                            return e.productId !== t
                                                        }));
                                                        return B((function(e) {
                                                            return e.filter((function(e) {
                                                                return !e.avaiableProductIds.includes(t) && [].concat(Pe(r), Pe(x)).some((function(t) {
                                                                    return e.avaiableProductIds.includes(t.productId)
                                                                }))
                                                            }))
                                                        })), r
                                                    }
                                                    if (e.some((function(e) {
                                                            return e.productId === t
                                                        }))) return t === h.b.approvalStandard.productId ? [{
                                                        productId: t,
                                                        planPeriod: W
                                                    }] : e.filter((function(e) {
                                                        return e.productId !== t
                                                    })).concat({
                                                        productId: t,
                                                        planPeriod: W
                                                    });
                                                    var n = e.concat({
                                                        productId: t,
                                                        planPeriod: W
                                                    });
                                                    return B((function(e) {
                                                        return e.filter((function(e) {
                                                            return [].concat(Pe(n), Pe(x)).some((function(t) {
                                                                return e.avaiableProductIds.includes(t.productId)
                                                            }))
                                                        }))
                                                    })), n
                                                }));
                                            case 8:
                                            case "end":
                                                return r.stop()
                                        }
                                    }), r)
                                })))
                            },
                            popular: Le.includes(e.productId),
                            selected: null == K ? void 0 : K.some((function(t) {
                                return t.productId === e.productId
                            })),
                            disabled: x.some((function(t) {
                                return t.productId === e.productId && t.status === b.f.ACTIVE
                            })) || V.some((function(t) {
                                return t.productId === e.productId
                            })) || !te && !(null == K ? void 0 : K.some((function(e) {
                                return e.productId === h.b.approvalStandard.productId
                            }))) && [h.b.attendanceStandard.productId, h.b.payStandard.productId, h.b.financeStandard.productId].includes(e.productId) && w.some((function(e) {
                                return e.productGroupId === r.productGroupId && "DELETED" === e.productStatus
                            })) && !w.some((function(t) {
                                return t.productGroupId === e.productGroupId && "BEFORE" === t.productStatus
                            })),
                            buttonName: le(e),
                            reservation: V.some((function(t) {
                                return t.productId === e.productId
                            })),
                            status: x.some((function(t) {
                                return t.productId === Object(D.b)(e.productId) && [b.f.ACTIVE, b.f.SUSPENDED_TRIALEND].includes(t.status)
                            })) ? "TRIAL" : x.some((function(t) {
                                return t.productId === e.productId && t.status === b.f.ACTIVE
                            })) ? "USING" : w.some((function(t) {
                                return t.productGroupId === e.productGroupId && "BEFORE" === t.productStatus
                            })) ? "BEFORE" : "NONE"
                        }, 1 === t && (x.some((function(e) {
                            return e.productId === h.b.approvalTrial.productId && e.status === b.f.ACTIVE
                        })) && !V.some((function(e) {
                            return Object(S.a)(e.productId) && "START_PAID_SERVICE" === e.type
                        })) && !V.some((function(e) {
                            return Object(S.g)(e.productId) && "START_PAID_SERVICE" === e.type
                        })) || x.some((function(e) {
                            return e.productId === h.b.approvalTrial.productId && e.status === b.f.SUSPENDED_TRIALEND
                        })) && !V.some((function(e) {
                            return Object(S.a)(e.productId) && "START_PAID_SERVICE" === e.type
                        })) && !V.some((function(e) {
                            return Object(S.g)(e.productId) && "START_PAID_SERVICE" === e.type
                        })) || !x.some((function(e) {
                            return [h.b.approvalStandard.productId, h.b.approvalTrial.productId].includes(e.productId) && [b.f.ACTIVE, b.f.SUSPENDED_TRIALEND].includes(e.status)
                        }))) && K.every((function(e) {
                            return e.productId !== h.b.approvalStandard.productId
                        })) && a.a.createElement("div", {
                            className: "unavailable_ribbon"
                        }, a.a.createElement("span", {
                            className: "msg"
                        }, a.a.createElement("strong", null, d.a.t("purchase.products.support.dependency.banner")), d.a.t("purchase.products.support.dependency.alert"))))
                    })) : J.filter((function(e) {
                        return "TRIAL" !== e.productType
                    })).map((function(e) {
                        return a.a.createElement(he, {
                            key: e.productId,
                            product: e,
                            planPeriod: W,
                            onSelect: function(e) {
                                Y((function(t) {
                                    return t.some((function(t) {
                                        return t.productId === e
                                    })) ? (B((function(t) {
                                        return t.filter((function(t) {
                                            return !t.avaiableProductIds.includes(e)
                                        }))
                                    })), []) : (t.some((function(t) {
                                        return t.productId === e
                                    })) || B((function(t) {
                                        return t.filter((function(t) {
                                            return t.avaiableProductIds.includes(e)
                                        }))
                                    })), [{
                                        productId: e,
                                        planPeriod: W
                                    }])
                                }))
                            },
                            popular: Le.includes(e.productId),
                            selected: K.some((function(t) {
                                return t.productId === e.productId
                            })),
                            disabled: "FREE" === e.productType && ee && ee > 0 || X && "PAY" === X.productType && e.productGrade < (null == X ? void 0 : X.productGrade) || e.productId === (null == X ? void 0 : X.productId),
                            buttonName: se(e),
                            status: (t = J.filter((function(e) {
                                return "TRIAL" !== e.productType
                            })).reduce((function(e, t) {
                                return e.productGrade < t.productGrade ? t : e
                            }), J[0]), (h.e.NOTE === r.productGroupId ? h.f.CNT_BZ === e.productId : t.productId === e.productId) && (Z || q) ? "TRIAL" : e.productId === (null == X ? void 0 : X.productId) ? "USING" : "NONE")
                        });
                        var t
                    })))), a.a.createElement("ul", {
                        className: "lw_note_list"
                    }, O.a.clovaNote.productGroupId === r.productGroupId ? a.a.createElement("li", null, d.a.t("purchase.products.plan.desc.clovanote")) : O.a.storage.productGroupId === r.productGroupId ? a.a.createElement(a.a.Fragment, null, a.a.createElement("li", null, d.a.t("purchase.products.sharedStorage.downgrade")), a.a.createElement("li", null, d.a.t("purchase.products.sharedStorage.dependency"))) : a.a.createElement(a.a.Fragment, null, a.a.createElement("li", null, d.a.t("purchase.products.plan.desc.common.memberPrice")), r.productGroupId === O.a.core.productGroupId && a.a.createElement("li", null, d.a.t("purchase.products.plan.desc.collabo.freeLimit")), a.a.createElement("li", null, d.a.t("purchase.products.plan.desc.common.optionTrialEnd")), r.productGroupId === O.a.core.productGroupId && a.a.createElement("li", null, d.a.t("purchase.products.plan.desc.corePlan.desc")))), r.productGroupId !== O.a.storage.productGroupId && a.a.createElement(a.a.Fragment, null, a.a.createElement("div", {
                        className: "sub_header"
                    }, a.a.createElement("h4", {
                        className: "sub_title"
                    }, d.a.t("monthly.table.type.option")), a.a.createElement("p", {
                        className: "desc"
                    }, d.a.t("purchase.products.option.plan.desc"))), a.a.createElement("div", {
                        className: "option_product_list"
                    }, z.filter((function(e) {
                        return !Me.includes(e.subOptionId)
                    })).sort((function(e, t) {
                        var r, n;
                        return (null !== (r = ie.a[e.optionProductId]) && void 0 !== r ? r : -1) - (null !== (n = ie.a[t.optionProductId]) && void 0 !== n ? n : 0)
                    })).map((function(e) {
                        var t = U.find((function(t) {
                            var r = t.optionProductId,
                                n = t.type;
                            return r === e.optionProductId && n !== b.c.CANCEL
                        }));
                        return a.a.createElement(ye, {
                            key: e.subOptionId,
                            optionProductDetail: e,
                            selected: null == H ? void 0 : H.some((function(t) {
                                return t.optionProductId === e.optionProductId && t.subOptionId === e.subOptionId
                            })),
                            onSelect: function(t, r, n) {
                                return Ge(void 0, void 0, void 0, regeneratorRuntime.mark((function o() {
                                    return regeneratorRuntime.wrap((function(o) {
                                        for (;;) switch (o.prev = o.next) {
                                            case 0:
                                                if (![h.d.OCE1, h.d.OCE2].includes(t)) {
                                                    o.next = 4;
                                                    break
                                                }
                                                if (H.some((function(e) {
                                                        return e.optionProductId === t
                                                    }))) {
                                                    o.next = 4;
                                                    break
                                                }
                                                return o.next = 4, Object(I.c)((function(e) {
                                                    return {
                                                        type: "alert",
                                                        title: a.a.createElement(s.a, {
                                                            i18nKey: t === h.d.OCE1 ? "purchase.products.core.coEdit.alert" : "purchase.products.drive.coEdit.alert"
                                                        }),
                                                        description: a.a.createElement(s.a, {
                                                            i18nKey: t === h.d.OCE1 ? "purchase.products.core.coEdit.alert.desc" : "purchase.products.drive.coEdit.alert.desc"
                                                        }),
                                                        onConfirm: e
                                                    }
                                                }));
                                            case 4:
                                                if (e.availableProductIds.some((function(e) {
                                                        return x.some((function(t) {
                                                            return t.productId === e && t.status === b.f.ACTIVE
                                                        })) || K.some((function(t) {
                                                            return t.productId === e
                                                        }))
                                                    }))) {
                                                    o.next = 7;
                                                    break
                                                }
                                                return o.next = 7, Object(I.a)((function(e, t) {
                                                    return {
                                                        title: d.a.t("purchase.products.support.dependency.alert"),
                                                        onConfirm: t
                                                    }
                                                }));
                                            case 7:
                                                B((function(a) {
                                                    return Array.isArray(a) ? a.some((function(t) {
                                                        return t.optionProductId === e.optionProductId && t.subOptionId === e.subOptionId
                                                    })) ? a.filter((function(e) {
                                                        return e.optionProductId !== t && e.subOptionId !== r
                                                    })) : a.concat({
                                                        productGroupId: e.productGroupId,
                                                        optionProductId: t,
                                                        subOptionId: r,
                                                        avaiableProductIds: e.availableProductIds,
                                                        itemCount: n
                                                    }) : [{
                                                        productGroupId: e.productGroupId,
                                                        optionProductId: t,
                                                        subOptionId: r,
                                                        avaiableProductIds: e.availableProductIds,
                                                        itemCount: n
                                                    }]
                                                }));
                                            case 8:
                                            case "end":
                                                return o.stop()
                                        }
                                    }), o)
                                })))
                            },
                            buttonName: be(e),
                            unavailableBeforeSelect: me(e),
                            disabled: !Object(fe.d)(e.productGroupId) && pe(e) || !me(e) && pe(e) || "USING" === e.productStatus || !ce.a.isEmpty(t),
                            reservation: Object(fe.d)(e.productGroupId) && !ce.a.isEmpty(t),
                            status: "USING" === e.productStatus ? "USING" : M.some((function(t) {
                                return t.optionProductId === e.optionProductId && Me.includes(t.subOptionId) && ("USING" === t.productStatus || x.some((function(t) {
                                    return Object(D.a)(t.productId) === e.productGroupId && t.status === b.f.SUSPENDED_TRIALEND
                                })))
                            })) ? "TRIAL" : "NONE"
                        })
                    }))), (de || oe) && a.a.createElement("ul", {
                        className: "lw_note_list"
                    }, de && a.a.createElement("li", null, a.a.createElement(s.a, {
                        i18nKey: "purchase.products.plan.desc.common.optionReserv",
                        components: [a.a.createElement(i.b, {
                            className: "point_blue",
                            onClick: function() {
                                u.push("/billing/usage-status")
                            }
                        })]
                    })), oe && h.e.NOTE === r.productGroupId && a.a.createElement("li", null, a.a.createElement(s.a, {
                        i18nKey: "purchase.add.guide",
                        components: [a.a.createElement(i.b, {
                            className: "point_blue",
                            onClick: function() {
                                u.push("/billing/usage-status")
                            }
                        })]
                    })))), v && a.a.createElement(F, {
                        selectedProducts: [v],
                        onClickAdditionalTerm: function(e) {
                            e ? _(!0) : G(!1)
                        },
                        additionalTermCheck: R,
                        onClose: function(e) {
                            e ? u.go(0) : (G(!1), y(null))
                        }
                    }), A && a.a.createElement(T.a, {
                        onClose: function(e) {
                            G(e), _(!1)
                        }
                    }))
                },
                Ve = r(1758),
                Ue = r(65),
                Fe = function(e) {
                    var t = e.productId,
                        r = e.price,
                        n = e.plan,
                        o = Object(l.a)().t,
                        u = Object(h.i)(t);
                    if ("jp" === Object(c.e)().data.region) {
                        if (Object(h.n)(t) || u === h.e.NOTE_AI) return a.a.createElement(s.a, {
                            i18nKey: "purchase.products.panel.unitPriceJP",
                            values: {
                                price: Object(H.a)(r),
                                context: f.a.ENT_LINE_TAIWAN ? "TWD" : void 0
                            }
                        });
                        if (n === b.e.ANNUAL_LICENSE || u === h.e.ROGER) return a.a.createElement(s.a, {
                            i18nKey: "purchase.products.panel.unitPrice.piecesJP",
                            components: [a.a.createElement("span", {
                                key: "0",
                                className: "unit"
                            })],
                            values: {
                                unitPrice: Object(H.a)(r)
                            },
                            context: f.a.ENT_LINE_TAIWAN ? "TWD" : void 0
                        });
                        switch (t) {
                            case h.d.SHARED_STORAGE:
                            case h.d.BUSINESS_CONTACT:
                            case h.d.TRANSITION_TIME_ADD_TYPE1_ONCE:
                            case h.d.TRANSITION_TIME_ADD_TYPE1_MONTHLY:
                                return a.a.createElement(s.a, {
                                    i18nKey: "purchase.products.panel.unitPriceJP",
                                    values: {
                                        price: Object(H.a)(r),
                                        context: f.a.ENT_LINE_TAIWAN ? "TWD" : void 0
                                    }
                                });
                            default:
                                return a.a.createElement(s.a, {
                                    i18nKey: "purchase.products.panel.unitPrice.piecesJP",
                                    components: [a.a.createElement("span", {
                                        key: "0",
                                        className: "unit"
                                    })],
                                    values: {
                                        unitPrice: Object(H.a)(r)
                                    },
                                    context: f.a.ENT_LINE_TAIWAN ? "TWD" : void 0
                                })
                        }
                    }
                    switch (t) {
                        case h.d.COC:
                        case h.d.RECORDING_TRANS_SUMMARY_ONCE_CHARGE:
                        case h.d.RECORDING_TRANS_SUMMARY_MONTHLY_CHARGE:
                            return a.a.createElement(s.a, {
                                i18nKey: "purchase.products.panel.unitPrice.pieces",
                                components: [a.a.createElement("span", {
                                    key: "0",
                                    className: "unit"
                                })],
                                values: {
                                    unitPrice: Object(H.a)(r)
                                }
                            });
                        case h.d.TXI:
                            return a.a.createElement(s.a, {
                                i18nKey: "purchase.products.panel.unitPrice.times",
                                components: [a.a.createElement("span", {
                                    key: "0",
                                    className: "unit"
                                })],
                                values: {
                                    unitPrice: Object(H.a)(r)
                                }
                            });
                        case h.f.STG_1T:
                        case h.f.STG_5T:
                        case h.f.STG_10T:
                        case h.f.STG_25T:
                        case h.f.STG_50T:
                        case h.f.STG_100T:
                        case h.f.STG_500T:
                        case h.f.CNT_T:
                        case h.f.CNT_LT:
                        case h.f.CNT_TM:
                        case h.f.CNT_BZ:
                        case h.f.CNT_BZP:
                        case h.f.CNT_ENT:
                            return o("purchase.products.panel.unitPrice", {
                                price: Object(H.a)(r)
                            });
                        default:
                            return a.a.createElement(s.a, {
                                i18nKey: "purchase.products.panel.unitPrice.user",
                                components: [a.a.createElement("span", {
                                    key: "0",
                                    className: "unit"
                                })],
                                values: {
                                    unitPrice: Object(H.a)(r)
                                }
                            })
                    }
                },
                Ke = function(e) {
                    var t = e.productId,
                        r = e.name,
                        n = e.itemCount,
                        o = e.originalPrice,
                        c = e.price,
                        u = e.plan,
                        i = e.onRemove,
                        d = Object(l.a)().t;
                    return a.a.createElement("div", {
                        className: "item_cover"
                    }, a.a.createElement("span", {
                        className: "item_name"
                    }, r), o && a.a.createElement("span", {
                        className: "original_price"
                    }, a.a.createElement(s.a, {
                        i18nKey: "purchase.products.panel.unitPriceJP",
                        values: {
                            price: Object(H.a)(o),
                            context: f.a.ENT_LINE_TAIWAN ? "TWD" : void 0
                        }
                    })), n && a.a.createElement("span", {
                        className: "numbers"
                    }, n, " x"), a.a.createElement("span", {
                        className: "price"
                    }, a.a.createElement(Fe, {
                        productId: t,
                        price: c,
                        plan: u
                    })), a.a.createElement("button", {
                        type: "button",
                        className: "btn_remove",
                        onClick: i
                    }, a.a.createElement("i", {
                        className: "blind"
                    }, d("purchase.products.panel.cancelSelect"))))
                };

            function Ye(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, a, o, c, u = [],
                            i = !0,
                            d = !1;
                        try {
                            if (o = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                i = !1
                            } else
                                for (; !(i = (n = o.call(r)).done) && (u.push(n.value), u.length !== t); i = !0);
                        } catch (e) {
                            d = !0, a = e
                        } finally {
                            try {
                                if (!i && null != r.return && (c = r.return(), Object(c) !== c)) return
                            } finally {
                                if (d) throw a
                            }
                        }
                        return u
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return He(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? He(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function He(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var Be = function(e, t, r, n) {
                    return new(r || (r = Promise))((function(a, o) {
                        function c(e) {
                            try {
                                i(n.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function u(e) {
                            try {
                                i(n.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof r ? t : new r((function(e) {
                                e(t)
                            }))).then(c, u)
                        }
                        i((n = n.apply(e, t || [])).next())
                    }))
                },
                We = ue.DateTime.local().setZone("UTC+9").plus({
                    days: 1
                }).toFormat("yyyy.MM.dd"),
                Qe = function(e) {
                    var t = e.fold,
                        r = e.onToggle,
                        o = e.productGroup,
                        c = Object(l.a)().t,
                        u = Object(g.b)(),
                        d = u.selectedBasicProduct,
                        m = u.setSelectedBasicProduct,
                        f = u.selectedOptionProduct,
                        v = u.setSelectedOptionProduct,
                        N = u.planPeriod,
                        _ = u.subscriptions,
                        T = u.subscriptionOrders,
                        C = u.products,
                        R = u.productGroups,
                        j = u.optionProductDetails,
                        G = u.setReservationType,
                        L = u.setApplyDate,
                        w = u.moveStep,
                        k = Object(y.b)(),
                        M = Ye(Object(n.useState)(0), 2),
                        x = M[0],
                        V = M[1],
                        U = d.reduce((function(e, t) {
                            var r = C.find((function(e) {
                                return e.productId === t.productId
                            }));
                            return e + ((null == r ? void 0 : r.priceInfo["MONTHLY" === N ? "monthlyPrice" : "yearlyPrice"]) || 0)
                        }), 0) || 0,
                        F = U + (f && f.filter((function(e) {
                            return ![de.a.taxInvoice.optionProductId, de.a.corporationCard.optionProductId].includes(e.optionProductId)
                        })).reduce((function(e, t) {
                            var r = j.find((function(e) {
                                return e.optionProductId === t.optionProductId && e.subOptionId === t.subOptionId
                            }));
                            return r ? e + ((null == r ? void 0 : r.priceInfo.monthlyPrice) * (t.itemCount ? Number(t.itemCount) : 1) || 0) : e
                        }), 0) || 0),
                        K = a.a.createRef(),
                        B = Ye(Object(n.useState)(!1), 2),
                        W = B[0],
                        Q = B[1],
                        $ = _.find((function(e) {
                            return Object(D.a)(e.productId) === o.productGroupId && [b.f.ACTIVE, b.f.SUSPENDED_TRIALEND].includes(e.status)
                        })),
                        J = $ && Object(fe.d)(Object(D.a)($.productId)) && "TRIAL" === $.plan,
                        z = Ye(Object(n.useState)(We), 2),
                        X = z[0],
                        Z = z[1],
                        q = $ && (null == $ ? void 0 : $.planEndDate) && ue.DateTime.fromFormat(null == $ ? void 0 : $.planEndDate, "yyyy-MM-dd").plus({
                            day: 30
                        }).toFormat("yyyy.MM.dd"),
                        ee = Ye(Object(n.useState)("IMMEDIATELY"), 2),
                        te = ee[0],
                        re = ee[1],
                        ne = Object(fe.d)(o.productGroupId) && (_.some((function(e) {
                            return e.productId === Ue.a.approvalTrial.productId && e.status === b.f.ACTIVE
                        })) && !d.some((function(e) {
                            return Object(D.a)(e.productId) === O.a.approval.productGroupId
                        })) && d.some((function(e) {
                            return [O.a.attendance.productGroupId, O.a.payroll.productGroupId, O.a.finance.productGroupId].includes(Object(D.a)(e.productId)) && (_.some((function(t) {
                                return Object(D.a)(t.productId) === Object(D.a)(e.productId) && "TRIAL" === t.plan && [b.f.ACTIVE, b.f.SUSPENDED_TRIALEND].includes(t.status)
                            })) || T.some((function(t) {
                                return Object(D.a)(t.productId) === Object(D.a)(e.productId) && "START_PAID_SERVICE" === t.type
                            })))
                        })) || _.some((function(e) {
                            return e.productId === Ue.a.approvalTrial.productId && e.status === b.f.ACTIVE
                        })) && T.some((function(e) {
                            return Object(D.a)(e.productId) === Ue.a.approvalTrial.productGroup.productGroupId && "START_PAID_SERVICE" === e.type
                        })) && d.some((function(e) {
                            return _.some((function(t) {
                                return Object(D.a)(t.productId) === Object(D.a)(e.productId) && "TRIAL" === t.plan && t.status === b.f.ACTIVE
                            }))
                        })) || _.some((function(e) {
                            return e.productId === Ue.a.approvalTrial.productId && e.status === b.f.SUSPENDED_TRIALEND
                        })) && !d.some((function(e) {
                            return Object(D.a)(e.productId) === O.a.approval.productGroupId
                        })) && d.some((function(e) {
                            return [O.a.attendance.productGroupId, O.a.payroll.productGroupId, O.a.finance.productGroupId].includes(Object(D.a)(e.productId)) && (_.some((function(t) {
                                return Object(D.a)(t.productId) === Object(D.a)(e.productId) && "TRIAL" === t.plan && t.status === b.f.SUSPENDED_TRIALEND
                            })) || T.some((function(t) {
                                return Object(D.a)(t.productId) === Object(D.a)(e.productId) && "START_PAID_SERVICE" === t.type
                            })))
                        })) || _.some((function(e) {
                            return e.productId === Ue.a.approvalTrial.productId && e.status === b.f.SUSPENDED_TRIALEND
                        })) && T.some((function(e) {
                            return Object(D.a)(e.productId) === Ue.a.approvalTrial.productGroup.productGroupId && "START_PAID_SERVICE" === e.type
                        })) && !d.some((function(e) {
                            return R.some((function(t) {
                                return t.productGroupId === Object(D.a)(e.productId) && "DELETED" === t.productStatus
                            }))
                        })) || !_.some((function(e) {
                            return [Ue.a.approvalTrial.productId, Ue.a.approvalStandard.productId].includes(e.productId) && [b.f.ACTIVE, b.f.SUSPENDED_TRIALEND].includes(e.status)
                        })) && !d.some((function(e) {
                            return Object(D.a)(e.productId) === O.a.approval.productGroupId
                        })) && d.some((function(e) {
                            return R.some((function(t) {
                                return t.productGroupId === Object(D.a)(e.productId) && "DELETED" === t.productStatus
                            }))
                        }))),
                        ae = Object(fe.d)(o.productGroupId) && (_.some((function(e) {
                            return e.productId === Ue.a.approvalTrial.productId && e.status === b.f.ACTIVE
                        })) && d.some((function(e) {
                            return R.some((function(t) {
                                return t.productGroupId === Object(D.a)(e.productId) && "DELETED" === t.productStatus
                            }))
                        })) && d.some((function(e) {
                            return [O.a.attendance.productGroupId, O.a.payroll.productGroupId, O.a.finance.productGroupId].includes(Object(D.a)(e.productId))
                        })) || _.some((function(e) {
                            return e.productId === Ue.a.approvalTrial.productId && e.status === b.f.ACTIVE
                        })) && T.some((function(e) {
                            return Object(D.a)(e.productId) === Ue.a.approvalTrial.productGroup.productGroupId && "START_PAID_SERVICE" === e.type
                        })) && d.some((function(e) {
                            return R.some((function(t) {
                                return t.productGroupId === Object(D.a)(e.productId) && "DELETED" === t.productStatus
                            }))
                        })) || _.some((function(e) {
                            return e.productId === Ue.a.approvalTrial.productId && e.status === b.f.SUSPENDED_TRIALEND
                        })) && d.some((function(e) {
                            return R.some((function(t) {
                                return t.productGroupId === Object(D.a)(e.productId) && "DELETED" === t.productStatus
                            }))
                        })) && d.some((function(e) {
                            return [O.a.attendance.productGroupId, O.a.payroll.productGroupId, O.a.finance.productGroupId].includes(Object(D.a)(e.productId))
                        })) || _.some((function(e) {
                            return e.productId === Ue.a.approvalTrial.productId && e.status === b.f.SUSPENDED_TRIALEND
                        })) && T.some((function(e) {
                            return Object(D.a)(e.productId) === Ue.a.approvalTrial.productGroup.productGroupId && "START_PAID_SERVICE" === e.type
                        })) && d.some((function(e) {
                            return R.some((function(t) {
                                return t.productGroupId === Object(D.a)(e.productId) && "DELETED" === t.productStatus
                            }))
                        })) || !_.some((function(e) {
                            return [Ue.a.approvalTrial.productId, Ue.a.approvalStandard.productId].includes(e.productId) && [b.f.ACTIVE, b.f.SUSPENDED_TRIALEND].includes(e.status)
                        })) || _.some((function(e) {
                            return Ue.a.approvalStandard.productId === e.productId && e.status === b.f.ACTIVE
                        })) && (d.some((function(e) {
                            return R.some((function(t) {
                                return t.productGroupId === Object(D.a)(e.productId) && "DELETED" === t.productStatus
                            }))
                        })) || f.some((function(e) {
                            return e.avaiableProductIds.includes(Ue.a.approvalStandard.productId)
                        })))),
                        oe = Object(fe.d)(o.productGroupId) && (_.some((function(e) {
                            return e.productId === Ue.a.approvalTrial.productId && e.status === b.f.ACTIVE
                        })) && d.some((function(e) {
                            return R.some((function(t) {
                                return t.productGroupId === Object(D.a)(e.productId) && "DELETED" === t.productStatus
                            }))
                        })) && !d.some((function(e) {
                            return Object(D.a)(e.productId) === O.a.approval.productGroupId
                        })) && d.some((function(e) {
                            return [O.a.attendance.productGroupId, O.a.payroll.productGroupId, O.a.finance.productGroupId].includes(Object(D.a)(e.productId))
                        })) || _.some((function(e) {
                            return e.productId === Ue.a.approvalTrial.productId && e.status === b.f.ACTIVE
                        })) && T.some((function(e) {
                            return Object(D.a)(e.productId) === Ue.a.approvalTrial.productGroup.productGroupId && "START_PAID_SERVICE" === e.type
                        })) && d.some((function(e) {
                            return R.some((function(t) {
                                return t.productGroupId === Object(D.a)(e.productId) && "DELETED" === t.productStatus
                            }))
                        })) || _.some((function(e) {
                            return e.productId === Ue.a.approvalTrial.productId && e.status === b.f.SUSPENDED_TRIALEND
                        })) && d.some((function(e) {
                            return R.some((function(t) {
                                return t.productGroupId === Object(D.a)(e.productId) && "DELETED" === t.productStatus
                            }))
                        })) && !d.some((function(e) {
                            return Object(D.a)(e.productId) === O.a.approval.productGroupId
                        })) && d.some((function(e) {
                            return [O.a.attendance.productGroupId, O.a.payroll.productGroupId, O.a.finance.productGroupId].includes(Object(D.a)(e.productId))
                        })) || _.some((function(e) {
                            return e.productId === Ue.a.approvalTrial.productId && e.status === b.f.SUSPENDED_TRIALEND
                        })) && T.some((function(e) {
                            return Object(D.a)(e.productId) === Ue.a.approvalTrial.productGroup.productGroupId && "START_PAID_SERVICE" === e.type
                        })) && d.some((function(e) {
                            return R.some((function(t) {
                                return t.productGroupId === Object(D.a)(e.productId) && "DELETED" === t.productStatus
                            }))
                        })));
                    Object(n.useEffect)((function() {
                        p.f.getUserCount().then((function(e) {
                            var t = e.data,
                                r = t.totalCount,
                                n = t.deletedCount;
                            V(r - n)
                        }))
                    }), []), Object(n.useEffect)((function() {
                        if (!t && K.current) {
                            var e = K.current,
                                r = e.scrollHeight,
                                n = e.clientHeight;
                            Q(r > n)
                        }
                    }), [t]), Object(n.useEffect)((function() {
                        re(ne ? "RESERVATION" : "IMMEDIATELY")
                    }), [d, f, ne, ae]);
                    return a.a.createElement("div", {
                        className: "product_apply_panel"
                    }, a.a.createElement("div", {
                        className: "inner_cover"
                    }, a.a.createElement("div", {
                        className: Y()("item_contain", {
                            is_scroll: W
                        }),
                        ref: K
                    }, a.a.createElement("div", {
                        className: "sub_header"
                    }, a.a.createElement("h4", {
                        className: "sub_title"
                    }, a.a.createElement(s.a, {
                        i18nKey: "purchase.products.panel.title",
                        components: [a.a.createElement("em", {
                            className: "cnt"
                        })],
                        values: {
                            n: d.length + f.length
                        }
                    }))), a.a.createElement("div", {
                        className: "cart_body"
                    }, a.a.createElement("strong", {
                        className: "category_name"
                    }, c("monthly.table.type.plan")), d && 0 !== d.length ? d.map((function(e) {
                        var t = e.productId,
                            r = C.find((function(e) {
                                return e.productId === t
                            })),
                            n = P.b[t];
                        return a.a.createElement(Ke, {
                            key: t,
                            productId: t,
                            name: n,
                            price: (null == r ? void 0 : r.priceInfo["MONTHLY" === N ? "monthlyPrice" : "yearlyPrice"]) || 0,
                            onRemove: function() {
                                m((function(e) {
                                    return e.filter((function(e) {
                                        return e.productId !== t
                                    }))
                                })), v((function(e) {
                                    return e.filter((function(e) {
                                        return !e.avaiableProductIds.includes(t)
                                    }))
                                }))
                            }
                        })
                    })) : c("purchase.products.panel.noSelect")), a.a.createElement("div", {
                        className: "cart_body"
                    }, a.a.createElement("strong", {
                        className: "category_name"
                    }, c("monthly.table.type.option")), f && 0 !== f.length ? f.map((function(e) {
                        var t = e.optionProductId,
                            r = e.subOptionId,
                            n = e.itemCount,
                            o = j.find((function(e) {
                                return e.optionProductId === t && e.subOptionId === r
                            }));
                        return a.a.createElement(Ke, {
                            key: t,
                            productId: t,
                            name: P.a[r],
                            itemCount: n,
                            price: (null == o ? void 0 : o.priceInfo.monthlyPrice) || 0,
                            onRemove: function() {
                                v((function(e) {
                                    return e.filter((function(e) {
                                        return e.optionProductId !== t && e.subOptionId !== r
                                    }))
                                }))
                            }
                        })
                    })) : c("purchase.products.panel.noSelect"))), a.a.createElement("div", {
                        className: "price_cover"
                    }, a.a.createElement("div", {
                        className: "sub_header"
                    }, a.a.createElement("h4", {
                        className: "sub_title"
                    }, c("purchase.products.panel.expectedPrice"), a.a.createElement(i.c, {
                        direction: "center_bottom"
                    }, a.a.createElement(i.c.Message, null, a.a.createElement(s.a, {
                        i18nKey: "purchase.products.panel.expectedPrice.tooltip2",
                        components: [a.a.createElement("span", {
                            className: "point_blue"
                        })]
                    }))))), a.a.createElement("dl", {
                        className: "calc_items"
                    }, a.a.createElement("div", {
                        className: "rows"
                    }, a.a.createElement("dt", null, O.a.storage.productGroupId === o.productGroupId ? c("purchase.products.panel.usedPrice.woPerson") : c("purchase.products.panel.usedPrice")), a.a.createElement("dd", null, c("purchase.products.panel.unitPrice", {
                        price: Object(H.a)(O.a.storage.productGroupId === o.productGroupId ? U : F)
                    }))), a.a.createElement("div", {
                        className: "rows"
                    }, a.a.createElement("dt", null, c("purchase.products.panel.memberNum")), a.a.createElement("dd", {
                        className: "member_count"
                    }, a.a.createElement("input", {
                        type: "text",
                        value: O.a.storage.productGroupId === o.productGroupId ? "-" : x,
                        className: "count",
                        onChange: function(e) {
                            V(Number(e.target.value))
                        },
                        maxLength: 7,
                        onKeyPress: function(e) {
                            /[0-9]/.test(e.key) || e.preventDefault()
                        },
                        disabled: 0 === F || O.a.storage.productGroupId === o.productGroupId
                    }), a.a.createElement("span", {
                        className: "unit"
                    }, c("purchase.products.panel.numInput"))))), a.a.createElement("div", {
                        className: "total_price"
                    }, a.a.createElement("strong", {
                        className: "price"
                    }, c("purchase.products.panel.unitPrice", {
                        price: [O.a.storage.productGroupId, O.a.clovaNote.productGroupId].includes(o.productGroupId) ? Object(H.a)(F) : Object(H.a)(F * x)
                    })), a.a.createElement("span", {
                        className: "sub_note"
                    }, c("purchase.products.panel.price.desc")))), a.a.createElement("div", {
                        className: "submit_cover"
                    }, a.a.createElement("div", {
                        className: "sub_header"
                    }, a.a.createElement("h4", {
                        className: "sub_title"
                    }, c("purchase.products.panel.set.startDate"))), a.a.createElement("div", {
                        className: "start_option"
                    }, a.a.createElement("div", {
                        className: "option_cover"
                    }, a.a.createElement(i.m, {
                        label: c("purchase.products.panel.set.startDate.immed"),
                        checked: "IMMEDIATELY" === te,
                        onChange: function() {
                            return re("IMMEDIATELY")
                        },
                        disabled: ne
                    }), a.a.createElement("p", {
                        className: "desc"
                    }, c("purchase.products.panel.set.startDate.immed.desc"))), a.a.createElement("div", {
                        className: "option_cover"
                    }, a.a.createElement(i.m, {
                        label: c("purchase.products.panel.set.startDate.reserv"),
                        checked: "RESERVATION" === te,
                        onChange: function() {
                            return re("RESERVATION")
                        },
                        disabled: ae || !Object(fe.d)(o.productGroupId) && (_.some((function(e) {
                            return d.some((function(t) {
                                return Object(D.a)(t.productId) === Object(D.a)(e.productId)
                            })) && "TRIAL" === e.plan && e.status === b.f.ACTIVE && e.planEndDate && 0 === Math.ceil(ue.DateTime.fromFormat(e.planEndDate, "yyyy-MM-dd").diffNow().as("days"))
                        })) || !d.every((function(e) {
                            return _.some((function(t) {
                                return Object(D.a)(e.productId) === Object(D.a)(t.productId) && "TRIAL" === t.plan && [b.f.ACTIVE, b.f.SUSPENDED_TRIALEND].includes(t.status)
                            }))
                        })) || _.some((function(e) {
                            return d.some((function(t) {
                                return Object(D.a)(t.productId) === Object(D.a)(e.productId)
                            })) && ["FREE", "MONTHLY", "ANNUAL"].includes(e.plan) && e.status === b.f.ACTIVE
                        })) || o.productGroupId === O.a.storage.productGroupId || d.length < 1 || J && f.some((function(e) {
                            var t = e.optionProductId;
                            return !j.some((function(e) {
                                return e.optionProductId === t && Object(S.i)(e.subOptionId) && "USING" === e.productStatus
                            }))
                        })) || "TRIAL" !== (null == $ ? void 0 : $.plan) && f.some((function(e) {
                            var t = e.optionProductId;
                            return Object(fe.b)(t) && !j.some((function(e) {
                                var r = e.optionProductId,
                                    n = e.productStatus;
                                return r === t && "USING" === n
                            }))
                        })))
                    }), a.a.createElement(Ve.a, {
                        value: X,
                        format: "yyyy.MM.dd",
                        onChange: function(e) {
                            return Z(e)
                        },
                        minValue: We,
                        maxValue: q,
                        showTodayButton: !1,
                        disabled: "RESERVATION" !== te
                    }))), a.a.createElement("button", {
                        type: "button",
                        className: "btn_next",
                        disabled: ne && ae || !(d && (null == d ? void 0 : d.length) > 0) && !(f && (null == f ? void 0 : f.length) > 0),
                        onClick: function() {
                            return Be(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var t, r, n;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (!oe) {
                                                e.next = 4;
                                                break
                                            }
                                            return e.next = 3, Object(I.a)((function(e, t) {
                                                return {
                                                    title: c("purchase.product.apply.block.title"),
                                                    description: a.a.createElement(s.a, {
                                                        i18nKey: "purchase.product.apply.block.body.support"
                                                    }),
                                                    onConfirm: t
                                                }
                                            }));
                                        case 3:
                                            return e.abrupt("return");
                                        case 4:
                                            if (!_.find((function(e) {
                                                    return e.productId === Ue.a.driveLite.productId && e.status === b.f.ACTIVE
                                                })) || "USING" !== (null === (t = j.find((function(e) {
                                                    return e.optionProductId === h.d.OCE2
                                                }))) || void 0 === t ? void 0 : t.productStatus) || !d.some((function(e) {
                                                    var t = e.productId;
                                                    return [Ue.a.driveStandard.productId, Ue.a.driveStandardPlus.productId].includes(t)
                                                }))) {
                                                e.next = 11;
                                                break
                                            }
                                            return n = d.find((function(e) {
                                                var t = e.productId;
                                                return [Ue.a.driveStandard.productId, Ue.a.driveStandardPlus.productId].includes(t)
                                            })), e.next = 8, Object(I.c)((function(e) {
                                                return {
                                                    type: "alert",
                                                    title: c("purchase.products.drive.upgrade.alert.title"),
                                                    description: c("purchase.products.drive.upgrade.alert.desc", {
                                                        planName: P.b[(null == n ? void 0 : n.productId) || ""]
                                                    }),
                                                    onConfirm: e,
                                                    onCancel: function() {
                                                        return e(!1)
                                                    }
                                                }
                                            }));
                                        case 8:
                                            if (e.sent) {
                                                e.next = 11;
                                                break
                                            }
                                            return e.abrupt("return");
                                        case 11:
                                            if (!_.find((function(e) {
                                                    var t = e.productId,
                                                        r = e.status;
                                                    return t === Ue.a.coreStandard.productId && r === b.f.ACTIVE
                                                })) || "USING" !== (null === (r = j.find((function(e) {
                                                    return e.optionProductId === h.d.OCE1
                                                }))) || void 0 === r ? void 0 : r.productStatus) || !d.some((function(e) {
                                                    return e.productId === Ue.a.coreStandardPlus.productId
                                                }))) {
                                                e.next = 17;
                                                break
                                            }
                                            return e.next = 14, Object(I.c)((function(e) {
                                                return {
                                                    type: "alert",
                                                    title: c("purchase.products.drive.upgrade.alert.title"),
                                                    description: c("purchase.products.collabo.upgrade.alert.desc"),
                                                    onConfirm: e,
                                                    onCancel: function() {
                                                        return e(!1)
                                                    }
                                                }
                                            }));
                                        case 14:
                                            if (e.sent) {
                                                e.next = 17;
                                                break
                                            }
                                            return e.abrupt("return");
                                        case 17:
                                            if (!d.some((function(e) {
                                                    return e.productId === Ue.a.coreFree.productId
                                                }))) {
                                                e.next = 24;
                                                break
                                            }
                                            if (_.some((function(e) {
                                                    return ["TRIAL", "MONTHLY", "ANNUAL"].includes(e.plan)
                                                }))) {
                                                e.next = 22;
                                                break
                                            }
                                            if (!(x > 30)) {
                                                e.next = 22;
                                                break
                                            }
                                            return e.next = 22, Object(I.a)((function(e, t) {
                                                return {
                                                    title: c("purchase.products.collabo.free.unableApply.alert.title"),
                                                    description: a.a.createElement(s.a, {
                                                        i18nKey: "purchase.products.collabo.free.unableApply.alert.desc"
                                                    }),
                                                    onConfirm: t
                                                }
                                            }));
                                        case 22:
                                            return e.next = 24, Object(I.a)((function(e) {
                                                return {
                                                    title: c("purchase.products.free.apply.alert.title"),
                                                    description: a.a.createElement(s.a, {
                                                        i18nKey: "purchase.products.free.apply.alert.desc",
                                                        components: [a.a.createElement(i.b, {
                                                            className: "link",
                                                            onClick: Object(A.a)((function() {
                                                                k.open("".concat(E.a.GUIDE_DOCS_URL, "/adm-blupgrade-free-hc"))
                                                            }))
                                                        })]
                                                    }),
                                                    onConfirm: e
                                                }
                                            }));
                                        case 24:
                                            G(te), L(X), w(2);
                                        case 27:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        }
                    }, c("common.next")))), a.a.createElement("button", {
                        type: "button",
                        className: "btn_toggle_panel",
                        onClick: r
                    }, a.a.createElement("i", {
                        className: "toolip_msg"
                    }, c(t ? "purchase.products.panel.label" : "purchase.products.panel.label.closed"))))
                },
                $e = r(1752),
                Je = r(2106);

            function ze(e) {
                return function(e) {
                    if (Array.isArray(e)) return qe(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || Ze(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Xe(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, a, o, c, u = [],
                            i = !0,
                            d = !1;
                        try {
                            if (o = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                i = !1
                            } else
                                for (; !(i = (n = o.call(r)).done) && (u.push(n.value), u.length !== t); i = !0);
                        } catch (e) {
                            d = !0, a = e
                        } finally {
                            try {
                                if (!i && null != r.return && (c = r.return(), Object(c) !== c)) return
                            } finally {
                                if (d) throw a
                            }
                        }
                        return u
                    }
                }(e, t) || Ze(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Ze(e, t) {
                if (e) {
                    if ("string" == typeof e) return qe(e, t);
                    var r = {}.toString.call(e).slice(8, -1);
                    return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? qe(e, t) : void 0
                }
            }

            function qe(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var et = function(e, t, r, n) {
                    return new(r || (r = Promise))((function(a, o) {
                        function c(e) {
                            try {
                                i(n.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function u(e) {
                            try {
                                i(n.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof r ? t : new r((function(e) {
                                e(t)
                            }))).then(c, u)
                        }
                        i((n = n.apply(e, t || [])).next())
                    }))
                },
                tt = [h.g.ACV500, h.g.ACV400, h.g.PLG00, h.g.RSV00, h.g.COC00],
                rt = function(e) {
                    var t = e.productGroup,
                        r = Object(l.a)().t,
                        o = Object(g.b)(),
                        c = o.productGroups,
                        u = o.subscriptions,
                        d = o.products,
                        p = o.optionProductDetails,
                        m = o.selectedBasicProduct,
                        E = o.selectedOptionProduct,
                        v = o.planPeriod,
                        N = o.reservationType,
                        _ = o.applyDate,
                        C = o.moveStep,
                        R = o.reloadData,
                        L = Object(y.b)(),
                        w = 0,
                        k = Xe(Object(n.useState)([]), 2),
                        M = k[0],
                        x = k[1],
                        V = Xe(Object(n.useState)(!1), 2),
                        U = V[0],
                        F = V[1],
                        K = Xe(Object(n.useState)(!1), 2),
                        Y = K[0],
                        B = K[1],
                        W = ie.d.map((function(e) {
                            var t = m.find((function(t) {
                                    return Object(D.a)(t.productId) === e
                                })),
                                r = c.some((function(t) {
                                    var r = t.productGroupId,
                                        n = t.productStatus;
                                    return r === e && "USING" === n
                                }));
                            if (t) {
                                var n = d.find((function(e) {
                                        return t.productId === e.productId
                                    })),
                                    a = E.filter((function(t) {
                                        return t.productGroupId === e
                                    })).reduce((function(e, t) {
                                        var r = p.find((function(e) {
                                            return e.optionProductId === t.optionProductId && e.subOptionId === t.subOptionId
                                        }));
                                        return r && e.push(Object.assign(Object.assign({}, r), {
                                            itemCount: t.itemCount
                                        })), e
                                    }), []);
                                return {
                                    productGroup: e,
                                    productName: P.d[e],
                                    basicProduct: {
                                        productInfo: n,
                                        isUsing: r
                                    },
                                    planPeriod: v,
                                    optionProduct: a
                                }
                            }
                            var o = E.filter((function(t) {
                                return t.productGroupId === e
                            })).reduce((function(e, t) {
                                var r = p.find((function(e) {
                                    return e.optionProductId === t.optionProductId && e.subOptionId === t.subOptionId
                                }));
                                return r && e.push(Object.assign(Object.assign({}, r), {
                                    itemCount: t.itemCount
                                })), e
                            }), []);
                            return {
                                productGroup: e,
                                productName: P.d[e],
                                basicProduct: {
                                    isUsing: r
                                },
                                planPeriod: "MONTHLY",
                                optionProduct: o
                            }
                        })),
                        Q = function(e, t, n) {
                            return et(void 0, void 0, void 0, regeneratorRuntime.mark((function o() {
                                return regeneratorRuntime.wrap((function(o) {
                                    for (;;) switch (o.prev = o.next) {
                                        case 0:
                                            return o.next = 2, Object(ie.e)(e, t, n, n ? "CHANGE" : "CANCEL");
                                        case 2:
                                            if (o.sent) {
                                                o.next = 5;
                                                break
                                            }
                                            return o.abrupt("return", Object(I.a)((function(e, t) {
                                                return {
                                                    title: r("purchase.apply.free.plan.fail"),
                                                    description: a.a.createElement(s.a, {
                                                        i18nKey: "purchase.apply.free.plan.overquota.fail"
                                                    }),
                                                    onConfirm: t
                                                }
                                            })));
                                        case 5:
                                        case "end":
                                            return o.stop()
                                    }
                                }), o)
                            })))
                        };
                    return a.a.createElement(a.a.Fragment, null, a.a.createElement("div", {
                        className: "mng_payment"
                    }, a.a.createElement("div", {
                        className: "sub_header"
                    }, a.a.createElement("h4", {
                        className: "sub_title"
                    }, r("purchase.products.checkOut"))), W.map((function(e) {
                        var t = e.basicProduct,
                            n = e.optionProduct;
                        return t.productInfo || 0 !== n.length ? (t.isUsing || w++, a.a.createElement("table", {
                            key: e.productName,
                            width: "100%",
                            cellPadding: "0",
                            cellSpacing: "0",
                            className: "row_type"
                        }, a.a.createElement("tbody", null, a.a.createElement("tr", null, a.a.createElement("th", {
                            scope: "row"
                        }, r("purchase.products.checkout.productName")), a.a.createElement("td", null, a.a.createElement("div", {
                            className: "text_cover"
                        }, a.a.createElement("strong", null, e.productName)))), e.basicProduct.productInfo && a.a.createElement("tr", null, a.a.createElement("th", {
                            scope: "row"
                        }, r("purchase.products.checkout.planDetail")), a.a.createElement("td", null, a.a.createElement("div", {
                            className: "text_cover",
                            key: e.basicProduct.productInfo.productId
                        }, a.a.createElement("span", {
                            className: "item_cover"
                        }, P.b[e.basicProduct.productInfo.productId]), a.a.createElement("span", {
                            className: "item_cover"
                        }, Object(D.a)(e.basicProduct.productInfo.productId) === O.a.storage.productGroupId ? r("purchase.products.checkout.unitPrice.tb", {
                            unitPrice: "MONTHLY" === e.planPeriod ? Object(H.a)(e.basicProduct.productInfo.priceInfo.monthlyPrice) : Object(H.a)(e.basicProduct.productInfo.priceInfo.yearlyPrice),
                            n: P.b[e.basicProduct.productInfo.productId].replace("TB", ""),
                            context: f.a.ENT_LINE_TAIWAN ? "TWD" : void 0
                        }) : Object(D.a)(e.basicProduct.productInfo.productId) === O.a.clovaNote.productGroupId ? r("purchase.products.checkout.unitPrice.domain", {
                            unitPrice: "MONTHLY" === e.planPeriod ? Object(H.a)(e.basicProduct.productInfo.priceInfo.monthlyPrice) : Object(H.a)(e.basicProduct.productInfo.priceInfo.yearlyPrice),
                            context: f.a.ENT_LINE_TAIWAN ? "TWD" : void 0
                        }) : r("purchase.products.checkout.unitPrice.user", {
                            unitPrice: "MONTHLY" === e.planPeriod ? Object(H.a)(e.basicProduct.productInfo.priceInfo.monthlyPrice) : Object(H.a)(e.basicProduct.productInfo.priceInfo.yearlyPrice),
                            context: f.a.ENT_LINE_TAIWAN ? "TWD" : void 0
                        })), e.basicProduct.productInfo.productId !== h.f.COR_FR && a.a.createElement("span", {
                            className: "item_cover"
                        }, "MONTHLY" === e.planPeriod ? r("monthly.table.contract.monthly") : r("monthly.table.contract.annual"))))), e.optionProduct.length > 0 && a.a.createElement("tr", null, a.a.createElement("th", {
                            scope: "row"
                        }, r("purchase.products.checkout.optionDetail")), a.a.createElement("td", null, e.optionProduct.map((function(e) {
                            return a.a.createElement("div", {
                                className: "text_cover",
                                key: e.subOptionId
                            }, a.a.createElement("span", {
                                className: "item_cover"
                            }, P.a[null == e ? void 0 : e.subOptionId], e.itemCount && ", ".concat(r("ainote.option.count.variable", {
                                n: e.itemCount
                            }))), a.a.createElement("span", {
                                className: "item_cover"
                            }, function(t) {
                                switch (t) {
                                    case h.d.COC:
                                    case h.d.RECORDING_TRANS_SUMMARY_ONCE_CHARGE:
                                    case h.d.RECORDING_TRANS_SUMMARY_MONTHLY_CHARGE:
                                        return r("purchase.products.checkout.unitPrice.pieces", {
                                            unitPrice: Object(H.a)(e.priceInfo.monthlyPrice),
                                            context: f.a.ENT_LINE_TAIWAN ? "TWD" : void 0
                                        });
                                    case h.d.TXI:
                                        return r("purchase.products.checkout.unitPrice.times", {
                                            unitPrice: Object(H.a)(e.priceInfo.monthlyPrice),
                                            context: f.a.ENT_LINE_TAIWAN ? "TWD" : void 0
                                        });
                                    default:
                                        return r("purchase.products.checkout.unitPrice.user", {
                                            unitPrice: Object(H.a)(e.priceInfo.monthlyPrice),
                                            context: f.a.ENT_LINE_TAIWAN ? "TWD" : void 0
                                        })
                                }
                            }(e.optionProductId)), a.a.createElement("span", {
                                className: "item_cover"
                            }, r("monthly.table.contract.monthly")))
                        })))), (e.basicProduct.productInfo || e.optionProduct.length > 0) && a.a.createElement("tr", null, a.a.createElement("th", {
                            scope: "row"
                        }, r("purchase.products.checkout.clauseAgree")), a.a.createElement("td", null, a.a.createElement("div", {
                            className: "text_cover"
                        }, a.a.createElement(i.e, {
                            label: a.a.createElement(s.a, {
                                i18nKey: "purchase.products.checkout.clauseAgree.plan",
                                components: [a.a.createElement("a", {
                                    href: "#",
                                    onClick: function(t) {
                                        t.preventDefault(), L.open(Object(G.f)(e.productGroup))
                                    }
                                })],
                                values: {
                                    productName: e.productName
                                }
                            }),
                            checked: e.basicProduct.isUsing || M.includes(e.productName),
                            disabled: e.basicProduct.isUsing,
                            onChange: function(t) {
                                t.target.checked ? M.includes(e.productName) || x((function(t) {
                                    return t.concat(e.productName)
                                })) : x((function(t) {
                                    return e.optionProduct.some((function(e) {
                                        return e.optionProductId === h.d.TXI
                                    })) ? t.filter((function(t) {
                                        return t !== e.productName && "taxInvoiceTerm" !== t
                                    })) : e.optionProduct.some((function(e) {
                                        return e.optionProductId === h.d.COC
                                    })) ? t.filter((function(t) {
                                        return t !== e.productName && "corpCardTerm" !== t
                                    })) : t.filter((function(t) {
                                        return t !== e.productName
                                    }))
                                }))
                            }
                        }), e.optionProduct.length > 0 && e.optionProduct.map((function(e) {
                            return [h.d.TXI].includes(e.optionProductId) ? (w++, a.a.createElement("p", {
                                className: "lwds_checkbox_cover indent",
                                key: "".concat(e.optionProductId, "_add_term"),
                                onClick: Object(A.a)((function() {
                                    M.includes("taxInvoiceTerm") ? x((function(e) {
                                        return e.filter((function(e) {
                                            return "taxInvoiceTerm" !== e
                                        }))
                                    })) : B(!0)
                                }))
                            }, a.a.createElement("input", {
                                type: "checkbox",
                                className: "lwds_checkbox",
                                id: "taxInvoiceTerm",
                                checked: M.includes("taxInvoiceTerm"),
                                onClick: function(e) {
                                    return e.preventDefault()
                                }
                            }), a.a.createElement("label", {
                                htmlFor: "terms02"
                            }, a.a.createElement(s.a, {
                                i18nKey: "purchase.products.checkout.clauseAgree.option",
                                components: [a.a.createElement(i.b, {
                                    onClick: Object(A.a)((function() {}))
                                })],
                                values: {
                                    additionalAgree: r("additionalAgree.taxInvoice")
                                }
                            })))) : [h.d.COC].includes(e.optionProductId) ? (w++, a.a.createElement("p", {
                                className: "lwds_checkbox_cover indent",
                                key: "".concat(e.optionProductId, "_add_term"),
                                onClick: Object(A.a)((function() {
                                    M.includes("corpCardTerm") ? x((function(e) {
                                        return e.filter((function(e) {
                                            return "corpCardTerm" !== e
                                        }))
                                    })) : F(!0)
                                }))
                            }, a.a.createElement("input", {
                                type: "checkbox",
                                className: "lwds_checkbox",
                                id: "corpCardTerm",
                                checked: M.includes("corpCardTerm"),
                                onClick: function(e) {
                                    return e.preventDefault()
                                }
                            }), a.a.createElement("label", {
                                htmlFor: "terms02"
                            }, a.a.createElement(s.a, {
                                i18nKey: "purchase.products.checkout.clauseAgree.option",
                                components: [a.a.createElement(i.b, {
                                    onClick: Object(A.a)((function() {}))
                                })],
                                values: {
                                    additionalAgree: r("additionalAgree.corpCard")
                                }
                            })))) : null
                        })))))))) : null
                    })), a.a.createElement("ul", {
                        className: "lw_note_list"
                    }, a.a.createElement("li", null, r("purchase.products.checkout.annualPenalty")), h.e.NOTE !== t.productGroupId && a.a.createElement("li", null, r("purchase.products.checkout.payNotice")), h.e.NOTE === t.productGroupId && a.a.createElement("li", null, r("purchase.products.checkout.payNotice.domain"))), a.a.createElement("div", {
                        className: "sub_header"
                    }, a.a.createElement("h4", {
                        className: "sub_title"
                    }, r("purchase.products.checkout.applyDate.title"))), a.a.createElement("table", {
                        width: "100%",
                        cellPadding: "0",
                        cellSpacing: "0",
                        className: "row_type"
                    }, a.a.createElement("tbody", null, a.a.createElement("tr", null, a.a.createElement("th", {
                        scope: "row"
                    }, r("purchase.products.checkout.applyDate")), a.a.createElement("td", null, a.a.createElement("div", {
                        className: "text_cover"
                    }, a.a.createElement("strong", null, "RESERVATION" === N && _ ? ue.DateTime.fromFormat(_, "yyyy.MM.dd").toFormat("yyyy.MM.dd") : ue.DateTime.now().toFormat("yyyy.MM.dd"))))))), a.a.createElement("ul", {
                        className: "lw_note_list"
                    }, a.a.createElement("li", null, r("purchase.products.checkout.reservApply")), [O.a.approval.productGroupId, O.a.attendance.productGroupId, O.a.payroll.productGroupId, O.a.finance.productGroupId].includes(t.productGroupId) && a.a.createElement("li", null, r("purchase.products.checkout.reservApply.support")), t.productGroupId === O.a.storage.productGroupId && a.a.createElement("li", null, r("purchase.products.checkout.reservApply.sharedStorage")))), a.a.createElement("div", {
                        className: "task_area"
                    }, a.a.createElement(i.d, {
                        label: r("common.prev"),
                        size: "large",
                        onClick: function() {
                            return C(1)
                        }
                    }), a.a.createElement(i.d, {
                        label: r("purchase.products.checkout.applyBtn"),
                        size: "large",
                        type: "contained",
                        onClick: function() {
                            return et(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var t, n, a, o, c, i, l, s, f, y, O, A;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.prev = 0, j.a.show(), t = [], "IMMEDIATELY" === N ? (n = m, (a = m.find((function(e) {
                                                return e.productId === h.b.approvalStandard.productId
                                            }))) && (o = u.find((function(e) {
                                                return "TRIAL" === e.plan && e.productId === Object(D.b)(a.productId) && [b.f.ACTIVE, b.f.SUSPENDED_TRIALEND].includes(e.status)
                                            }))) && (c = p.filter((function(e) {
                                                return e.availableProductIds.includes(o.productId) && tt.includes(e.subOptionId) && "USING" === e.productStatus
                                            })), i = c.filter((function(e) {
                                                return !E.some((function(t) {
                                                    return t.optionProductId === e.optionProductId
                                                }))
                                            })), l = i.map((function(e) {
                                                return function() {
                                                    return b.g.deleteOptionProducts(o.subscriptionId, e.optionProductId)
                                                }
                                            })), t.push.apply(t, ze(l)), t.push((function() {
                                                return b.g.paidConversion(o.subscriptionId, a.productId, "MONTHLY" === v ? b.e.MONTHLY : b.e.ANNUAL)
                                            })), n = m.filter((function(e) {
                                                return e.productId !== h.b.approvalStandard.productId
                                            }))), n.forEach((function(e) {
                                                var r = e.productId;
                                                return et(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                                    var n, a, o, c, i, l, s, m, f;
                                                    return regeneratorRuntime.wrap((function(e) {
                                                        for (;;) switch (e.prev = e.next) {
                                                            case 0:
                                                                (n = u.find((function(e) {
                                                                    return "TRIAL" === e.plan && (Object(S.g)(e.productId) ? e.productId === Object(D.b)(r) : Object(D.a)(e.productId) === Object(D.a)(r)) && [b.f.ACTIVE, b.f.SUSPENDED_TRIALEND].includes(e.status)
                                                                }))) ? (a = p.filter((function(e) {
                                                                    return e.availableProductIds.includes(n.productId) && tt.includes(e.subOptionId) && "USING" === e.productStatus
                                                                })), o = a.filter((function(e) {
                                                                    return !E.some((function(t) {
                                                                        return t.optionProductId === e.optionProductId
                                                                    }))
                                                                })), h.b.coreFree.productId === r && t.push((function() {
                                                                    return Q(n.subscriptionId, n.productId, r)
                                                                })), c = o.map((function(e) {
                                                                    return function() {
                                                                        return b.g.deleteOptionProducts(n.subscriptionId, e.optionProductId)
                                                                    }
                                                                })), t.push.apply(t, ze(c)), h.b.coreFree.productId === r ? t.push((function() {
                                                                    return b.g.convertFreeService(n.subscriptionId, r)
                                                                })) : t.push((function() {
                                                                    return b.g.paidConversion(n.subscriptionId, r, v === b.e.MONTHLY ? b.e.MONTHLY : b.e.ANNUAL)
                                                                }))) : (i = Object(D.a)(r), (l = u.find((function(e) {
                                                                    return Object(D.a)(e.productId) === i && e.status === b.f.ACTIVE
                                                                }))) ? (s = l.productId, m = d.find((function(e) {
                                                                    return e.productId === s
                                                                })), (f = d.find((function(e) {
                                                                    return e.productId === r
                                                                }))) && m && (null == f ? void 0 : f.productGrade) > (null == m ? void 0 : m.productGrade) && (h.b.coreFree.productId === m.productId ? t.push((function() {
                                                                    return b.g.paidConversion(l.subscriptionId, r, v === b.e.MONTHLY ? b.e.MONTHLY : b.e.ANNUAL)
                                                                })) : t.push((function() {
                                                                    return b.g.upgradeBasicProduct(l.subscriptionId, r)
                                                                })))) : t.push((function() {
                                                                    return et(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                                                        return regeneratorRuntime.wrap((function(e) {
                                                                            for (;;) switch (e.prev = e.next) {
                                                                                case 0:
                                                                                    return e.abrupt("return", b.g.applyBasicProduct(r, h.b.coreFree.productId === r ? null : v === b.e.MONTHLY ? b.e.MONTHLY : b.e.ANNUAL).then((function(e) {
                                                                                        return et(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                                                                            var r, n, a, o;
                                                                                            return regeneratorRuntime.wrap((function(t) {
                                                                                                for (;;) switch (t.prev = t.next) {
                                                                                                    case 0:
                                                                                                        return r = e.data, n = r.productId, a = r.subscriptionId, o = [], E.forEach((function(e) {
                                                                                                            e.productGroupId === Object(D.a)(n) && o.push((function() {
                                                                                                                return b.g.applyOptionProduct(a, e.optionProductId, e.subOptionId, b.e.MONTHLY, e.itemCount)
                                                                                                            }))
                                                                                                        })), t.next = 5, $e.a.serial(o);
                                                                                                    case 5:
                                                                                                    case "end":
                                                                                                        return t.stop()
                                                                                                }
                                                                                            }), t)
                                                                                        })))
                                                                                    })));
                                                                                case 1:
                                                                                case "end":
                                                                                    return e.stop()
                                                                            }
                                                                        }), e)
                                                                    })))
                                                                })));
                                                            case 2:
                                                            case "end":
                                                                return e.stop()
                                                        }
                                                    }), e)
                                                })))
                                            })), E.forEach((function(e) {
                                                var r = u.find((function(t) {
                                                    return new h.b(t.productId).productGroup.productGroupId === e.productGroupId
                                                }));
                                                r && (p.find((function(t) {
                                                    return t.optionProductId === e.optionProductId && tt.includes(t.subOptionId) && "USING" === t.productStatus
                                                })) ? t.push((function() {
                                                    return b.g.paidConversionOptionProduct(r.subscriptionId, e.optionProductId, e.subOptionId, b.e.MONTHLY)
                                                })) : t.push((function() {
                                                    return b.g.applyOptionProduct(r.subscriptionId, e.optionProductId, e.subOptionId, b.e.MONTHLY, e.itemCount)
                                                })))
                                            }))) : (s = m, (f = m.find((function(e) {
                                                return e.productId === h.b.approvalStandard.productId
                                            }))) && (y = u.find((function(e) {
                                                return "TRIAL" === e.plan && e.productId === Object(D.b)(f.productId) && [b.f.ACTIVE, b.f.SUSPENDED_TRIALEND].includes(e.status)
                                            }))) && (t.push((function() {
                                                return b.g.createSubscriptionOrders(y.subscriptionId, "START_PAID_SERVICE", ue.DateTime.fromFormat(_, "yyyy.MM.dd").toFormat("yyyy-MM-dd"), f.productId, "MONTHLY" === v ? b.e.MONTHLY : b.e.ANNUAL)
                                            })), O = p.filter((function(e) {
                                                return e.availableProductIds.includes(y.productId) && tt.includes(e.subOptionId) && "USING" === e.productStatus
                                            })), A = O.filter((function(e) {
                                                return !E.some((function(t) {
                                                    return t.optionProductId === e.optionProductId
                                                }))
                                            })).map((function(e) {
                                                return function() {
                                                    return b.g.createOptionProductOrders(e.optionProductId, e.subOptionId, null, b.c.CANCEL, ue.DateTime.fromFormat(_, "yyyy.MM.dd").toFormat("yyyy-MM-dd"))
                                                }
                                            })), t.push.apply(t, ze(A)), s = m.filter((function(e) {
                                                return e.productId !== h.b.approvalStandard.productId
                                            }))), s.forEach((function(e) {
                                                var r = e.productId,
                                                    n = u.find((function(e) {
                                                        return e.productId === Object(D.b)(r) && [b.f.ACTIVE, b.f.SUSPENDED_TRIALEND].includes(e.status)
                                                    }));
                                                if (n) {
                                                    t.push((function() {
                                                        return b.g.createSubscriptionOrders(n.subscriptionId, "START_PAID_SERVICE", ue.DateTime.fromFormat(_, "yyyy.MM.dd").toFormat("yyyy-MM-dd"), r, v === b.e.MONTHLY ? b.e.MONTHLY : b.e.ANNUAL)
                                                    }));
                                                    var a = p.filter((function(e) {
                                                        return e.availableProductIds.includes(n.productId) && tt.includes(e.subOptionId) && "USING" === e.productStatus
                                                    })).filter((function(e) {
                                                        return !E.some((function(t) {
                                                            return t.optionProductId === e.optionProductId
                                                        }))
                                                    })).map((function(e) {
                                                        return function() {
                                                            return b.g.createOptionProductOrders(e.optionProductId, e.subOptionId, null, b.c.CANCEL, ue.DateTime.fromFormat(_, "yyyy.MM.dd").toFormat("yyyy-MM-dd"))
                                                        }
                                                    }));
                                                    t.push.apply(t, ze(a))
                                                }
                                            })), E.forEach((function(e) {
                                                p.find((function(t) {
                                                    return t.optionProductId === e.optionProductId && tt.includes(t.subOptionId) && "USING" === t.productStatus
                                                })) ? t.push((function() {
                                                    return b.g.createOptionProductOrders(e.optionProductId, e.subOptionId, b.e.MONTHLY, b.c.START_PAID_SERVICE, ue.DateTime.fromFormat(_, "yyyy.MM.dd").toFormat("yyyy-MM-dd"), e.itemCount)
                                                })) : t.push((function() {
                                                    return b.g.createOptionProductOrders(e.optionProductId, e.subOptionId, b.e.MONTHLY, b.c.APPLY, ue.DateTime.fromFormat(_, "yyyy.MM.dd").toFormat("yyyy-MM-dd"), e.itemCount)
                                                }))
                                            }))), e.next = 6, $e.a.serial(t);
                                        case 6:
                                            return e.next = 8, Object(I.a)((function(e) {
                                                return {
                                                    type: "confirm",
                                                    title: r("purchase.products.apply.alert"),
                                                    onConfirm: e
                                                }
                                            }));
                                        case 8:
                                            return e.next = 10, R();
                                        case 10:
                                            C(3), e.next = 18;
                                            break;
                                        case 13:
                                            if (e.prev = 13, e.t0 = e.catch(0), Object(I.d)(e.t0)) {
                                                e.next = 18;
                                                break
                                            }
                                            return e.next = 18, Object(I.a)((function(e) {
                                                return {
                                                    title: r("common.exception.tit"),
                                                    description: r("common.exception.desc"),
                                                    onConfirm: e
                                                }
                                            }));
                                        case 18:
                                            return e.prev = 18, j.a.hide(), e.finish(18);
                                        case 21:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e, null, [
                                    [0, 13, 18, 21]
                                ])
                            })))
                        },
                        onKeyPress: function(e) {
                            e.preventDefault()
                        },
                        disabled: M.length < w
                    })), U && a.a.createElement(T.a, {
                        onClose: function(e) {
                            e ? M.includes("corpCardTerm") || x((function(e) {
                                return e.concat("corpCardTerm")
                            })) : x((function(e) {
                                return e.filter((function(e) {
                                    return "corpCardTerm" !== e
                                }))
                            })), F(!1)
                        }
                    }), Y && a.a.createElement(Je.a, {
                        onClose: function(e) {
                            e ? M.includes("taxInvocieTerm") || x((function(e) {
                                return e.concat("taxInvoiceTerm")
                            })) : x((function(e) {
                                return e.filter((function(e) {
                                    return "taxInvoiceTerm" !== e
                                }))
                            })), B(!1)
                        }
                    }))
                };

            function nt(e) {
                return function(e) {
                    if (Array.isArray(e)) return ct(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || ot(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function at(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, a, o, c, u = [],
                            i = !0,
                            d = !1;
                        try {
                            if (o = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                i = !1
                            } else
                                for (; !(i = (n = o.call(r)).done) && (u.push(n.value), u.length !== t); i = !0);
                        } catch (e) {
                            d = !0, a = e
                        } finally {
                            try {
                                if (!i && null != r.return && (c = r.return(), Object(c) !== c)) return
                            } finally {
                                if (d) throw a
                            }
                        }
                        return u
                    }
                }(e, t) || ot(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function ot(e, t) {
                if (e) {
                    if ("string" == typeof e) return ct(e, t);
                    var r = {}.toString.call(e).slice(8, -1);
                    return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? ct(e, t) : void 0
                }
            }

            function ct(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var ut = [{
                    step: 1,
                    label: d.a.t("purchase.products.choosePlan")
                }, {
                    step: 2,
                    label: d.a.t("purchase.products.checkOut")
                }],
                it = function(e) {
                    var t = e.productGroupId,
                        r = Object(l.a)().t,
                        o = Object(v.f)(),
                        c = Object(g.b)(),
                        u = c.step,
                        i = c.selectedBasicProduct,
                        d = c.selectedOptionProduct,
                        s = c.resetSelection,
                        p = at(Object(n.useState)(!0), 2),
                        m = p[0],
                        f = p[1],
                        b = new O.a(t);
                    return Object(n.useEffect)((function() {
                        f(0 === i.length && 0 === d.length)
                    }), [i, d]), a.a.createElement(v.c, {
                        breadcrumbs: [{
                            label: r("gnb.purchase_billing")
                        }].concat(nt(u >= 1 ? [{
                            label: r("lnb.purchase.product"),
                            onClick: function() {
                                s(), o.replace("/billing/apply-product")
                            }
                        }] : [])),
                        containerClassName: 1 === u ? Y()("side_panel", {
                            fold: m
                        }) : ""
                    }, a.a.createElement(v.b, {
                        className: "upgrade",
                        title: P.c[t],
                        guide: 0 === u ? "/adm-blupgrade-qm" : void 0
                    }, a.a.createElement("div", {
                        className: "contents_body"
                    }, (1 === u || 2 === u) && a.a.createElement(ae, {
                        navigator: ut
                    }), 1 === u && a.a.createElement(xe, {
                        productGroup: b
                    }), 2 === u && a.a.createElement(rt, {
                        productGroup: b
                    }), 3 === u && a.a.createElement(ne, null))), 1 === u && a.a.createElement(Qe, {
                        fold: m,
                        onToggle: function() {
                            f((function(e) {
                                return !e
                            }))
                        },
                        productGroup: b
                    }))
                },
                dt = r(1944),
                lt = r(46),
                st = r(1979),
                pt = r(1945);

            function mt(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, a, o, c, u = [],
                            i = !0,
                            d = !1;
                        try {
                            if (o = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                i = !1
                            } else
                                for (; !(i = (n = o.call(r)).done) && (u.push(n.value), u.length !== t); i = !0);
                        } catch (e) {
                            d = !0, a = e
                        } finally {
                            try {
                                if (!i && null != r.return && (c = r.return(), Object(c) !== c)) return
                            } finally {
                                if (d) throw a
                            }
                        }
                        return u
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return ft(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? ft(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function ft(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var bt = function(e, t, r, n) {
                    return new(r || (r = Promise))((function(a, o) {
                        function c(e) {
                            try {
                                i(n.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function u(e) {
                            try {
                                i(n.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof r ? t : new r((function(e) {
                                e(t)
                            }))).then(c, u)
                        }
                        i((n = n.apply(e, t || [])).next())
                    }))
                },
                It = ue.DateTime.local().setZone("UTC+9").plus({
                    days: 1
                }),
                Et = It.toFormat("yyyy.MM.dd"),
                vt = It.plus({
                    days: 30
                }).toFormat("yyyy.MM.dd"),
                yt = function() {
                    return Object(I.c)((function(e) {
                        return {
                            type: "confirm",
                            title: d.a.t("purchase.products.inuse.paidApply.changeRes.Success"),
                            onConfirm: e
                        }
                    }))
                },
                ht = function(e) {
                    var t = e.data,
                        r = e.onClose,
                        o = Object(l.a)().t,
                        c = Object(pt.c)(),
                        u = mt(Object(n.useState)("RESERVATION"), 2),
                        d = u[0],
                        m = u[1],
                        f = ue.DateTime.fromFormat(t.customerOrders.applyDate, "yyyy-MM-dd").toFormat("yyyy.MM.dd") || Et,
                        E = mt(Object(n.useState)(f), 2),
                        v = E[0],
                        y = E[1],
                        O = function(e) {
                            var r = e.optionProductId,
                                n = e.type;
                            return Object(h.i)(t.customerOrders.productId) === Object(h.i)(r) && b.c.APPLY === n
                        };
                    return a.a.createElement(R.a, null, a.a.createElement(C.a, {
                        className: "ly_common ly_product_plan"
                    }, a.a.createElement("h3", {
                        className: "tit"
                    }, o("purchase.products.inuse.PaidRes.layer.title")), a.a.createElement("div", {
                        className: "scroller"
                    }, a.a.createElement("p", {
                        className: "desc"
                    }, a.a.createElement(s.a, {
                        i18nKey: "purchase.products.inuse.swtchPaidRes.layer.desc"
                    })), a.a.createElement("div", {
                        className: "summary_box"
                    }, a.a.createElement("dl", null, a.a.createElement("dt", {
                        className: "title"
                    }, o("purchase.products.inuse.swtchPaidRes.layer.productName")), a.a.createElement("dd", {
                        className: "value"
                    }, a.a.createElement("span", {
                        className: "text_cover"
                    }, a.a.createElement("strong", null, o("cal_prefix_basic"), " ", "".concat(P.d[t.customerOrders.productId], " ").concat(P.b[t.customerOrders.productId]))), t.optionProductOrders && t.optionProductOrders.some(O) && a.a.createElement("span", {
                        className: "text_cover"
                    }, a.a.createElement("strong", null, o("purchase.products.inuse.swtchPaidRes.layer.prefixOption"), " ", t.optionProductOrders.filter(O).sort((function(e, t) {
                        return ie.a[e.optionProductId] - ie.a[t.optionProductId]
                    })).map((function(e) {
                        return "".concat(P.a[e.subOptionId]).concat(Object(h.n)(e.optionProductId) ? " ".concat(Object(P.f)(e.subOptionId)) : "", " ").concat((Object(fe.b)(e.optionProductId) || Object(h.k)(e.optionProductId)) && e.itemCount ? o("ainote.option.count.variable", {
                            n: Object(H.a)(e.itemCount)
                        }) : "")
                    })).join(", ")))), a.a.createElement("dt", {
                        className: "title"
                    }, o("purchase.products.inuse.swtchPaidRes.layer.date")), a.a.createElement("dd", {
                        className: "value"
                    }, a.a.createElement("div", {
                        className: "lwds_radio_cover"
                    }, a.a.createElement("input", {
                        type: "radio",
                        className: "lwds_radio",
                        name: "reserve_date",
                        id: "reserve_date01",
                        checked: "IMMEDIATELY" === d,
                        onChange: function() {
                            return bt(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.abrupt("return", m("IMMEDIATELY"));
                                        case 1:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        }
                    }), a.a.createElement("label", {
                        htmlFor: "reserve_date01"
                    }, o("purchase.products.inuse.swtchPaidRes.layer.immedBtn"))), a.a.createElement("div", {
                        className: "sub_option"
                    }, a.a.createElement("div", {
                        className: "lwds_radio_cover"
                    }, a.a.createElement("input", {
                        type: "radio",
                        className: "lwds_radio",
                        name: "reserve_date",
                        id: "reserve_date02",
                        checked: "RESERVATION" === d,
                        onChange: function() {
                            return m("RESERVATION")
                        }
                    }), a.a.createElement("label", {
                        htmlFor: "reserve_date02"
                    }, o("purchase.products.inuse.swtchPaidRes.layer.resBtn"))), a.a.createElement(Ve.a, {
                        value: v,
                        format: "yyyy.MM.dd",
                        onChange: function(e) {
                            y(e)
                        },
                        minValue: Et,
                        maxValue: vt,
                        showTodayButton: !1,
                        disabled: "RESERVATION" !== d
                    })), a.a.createElement("div", {
                        className: "lwds_radio_cover"
                    }, a.a.createElement("input", {
                        type: "radio",
                        className: "lwds_radio",
                        name: "reserve_date",
                        id: "reserve_date03",
                        checked: "CANCEL" === d,
                        onChange: function() {
                            return m("CANCEL")
                        }
                    }), a.a.createElement("label", {
                        htmlFor: "reserve_date03"
                    }, o("purchase.products.inuse.swtchPaidRes.layer.resCancelBtn"))))))), a.a.createElement("div", {
                        className: "btn_box"
                    }, a.a.createElement(i.d, {
                        label: o("common.cancel"),
                        onClick: function() {
                            return r()
                        }
                    }), a.a.createElement(i.d, {
                        label: o("common.confirm"),
                        type: "contained",
                        onClick: function() {
                            return bt(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var n, a, u, i, l, s, m;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (e.prev = 0, j.a.show(), "IMMEDIATELY" !== d) {
                                                e.next = 31;
                                                break
                                            }
                                            if (null === (n = t.customerOrders.licenseCount)) {
                                                e.next = 12;
                                                break
                                            }
                                            return e.next = 7, p.f.getUserCount().then((function(e) {
                                                return e.data.totalCount
                                            }));
                                        case 7:
                                            if (a = e.sent, !(n < a)) {
                                                e.next = 12;
                                                break
                                            }
                                            return e.next = 11, Object(I.a)((function(e, t) {
                                                return {
                                                    title: o("immediate.licenseCount.fail.title"),
                                                    description: o("immediate.licenseCount.fail.desc"),
                                                    onConfirm: t
                                                }
                                            }));
                                        case 11:
                                            return e.abrupt("return");
                                        case 12:
                                            return e.next = 14, c();
                                        case 14:
                                            if (e.sent) {
                                                e.next = 17;
                                                break
                                            }
                                            return e.abrupt("return");
                                        case 17:
                                            return u = [], e.next = 20, b.g.applyBasicProduct(t.customerOrders.productId, t.customerOrders.plan, t.customerOrders.licenseCount);
                                        case 20:
                                            return i = e.sent, l = i.data.subscriptionId, t.optionProductOrders.filter(O).forEach((function(e) {
                                                var r = e.type,
                                                    n = t.optionProductDetails.find((function(t) {
                                                        return t.optionProductId === e.optionProductId
                                                    }));
                                                (null == n ? void 0 : n.availableProductIds.includes(t.customerOrders.productId)) && r === b.c.APPLY && u.push((function() {
                                                    return b.g.applyOptionProduct(l, e.optionProductId, e.subOptionId, null, e.itemCount)
                                                }))
                                            })), e.next = 25, $e.a.serial(u);
                                        case 25:
                                            return e.next = 27, yt();
                                        case 27:
                                            return e.next = 29, r(!0);
                                        case 29:
                                            e.next = 60;
                                            break;
                                        case 31:
                                            if ("RESERVATION" !== d) {
                                                e.next = 48;
                                                break
                                            }
                                            return e.next = 34, c();
                                        case 34:
                                            if (e.sent) {
                                                e.next = 37;
                                                break
                                            }
                                            return e.abrupt("return");
                                        case 37:
                                            return (s = []).push((function() {
                                                return b.g.changeCustomerOrders(t.customerOrders.reserveNo, ue.DateTime.fromFormat(v, "yyyy.MM.dd").toFormat("yyyy-MM-dd"))
                                            })), t.optionProductOrders.filter(O).forEach((function(e) {
                                                var r = e.type,
                                                    n = t.optionProductDetails.find((function(t) {
                                                        return t.optionProductId === e.optionProductId
                                                    }));
                                                (null == n ? void 0 : n.availableProductIds.includes(t.customerOrders.productId)) && r === b.c.APPLY && s.push((function() {
                                                    return b.g.changeOptionProductOrders(e.optionProductId, ue.DateTime.fromFormat(v, "yyyy.MM.dd").toFormat("yyyy-MM-dd"))
                                                }))
                                            })), e.next = 42, $e.a.serial(s);
                                        case 42:
                                            return e.next = 44, yt();
                                        case 44:
                                            return e.next = 46, r(!0);
                                        case 46:
                                            e.next = 60;
                                            break;
                                        case 48:
                                            if ("CANCEL" !== d) {
                                                e.next = 60;
                                                break
                                            }
                                            return e.next = 51, Object(I.c)((function(e, t) {
                                                return {
                                                    type: "alert",
                                                    title: o("purchase.products.inuse.optionResv.alert.cancel"),
                                                    onConfirm: e,
                                                    onCancel: t
                                                }
                                            }));
                                        case 51:
                                            return m = [], t.optionProductOrders.filter(O).forEach((function(e) {
                                                m.push((function() {
                                                    return b.g.deleteOptionProductOrders(e.optionProductId)
                                                }))
                                            })), m.push((function() {
                                                return b.g.deleteCustomerOrders(t.customerOrders.reserveNo)
                                            })), e.next = 56, $e.a.serial(m);
                                        case 56:
                                            return e.next = 58, yt();
                                        case 58:
                                            return e.next = 60, r(!0);
                                        case 60:
                                            e.next = 67;
                                            break;
                                        case 62:
                                            if (e.prev = 62, e.t0 = e.catch(0), Object(I.d)(e.t0)) {
                                                e.next = 67;
                                                break
                                            }
                                            return e.next = 67, Object(I.a)((function(e, t) {
                                                return {
                                                    title: o("common.exception.tit"),
                                                    description: o("common.exception.desc"),
                                                    onConfirm: t
                                                }
                                            }));
                                        case 67:
                                            return e.prev = 67, j.a.hide(), e.finish(67);
                                        case 70:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e, null, [
                                    [0, 62, 67, 70]
                                ])
                            })))
                        },
                        disabled: "RESERVATION" === d && f === v
                    })), a.a.createElement("button", {
                        type: "button",
                        className: "btn_close",
                        onClick: function() {
                            return r()
                        }
                    }, o("common.close"))))
                };

            function Ot(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, a, o, c, u = [],
                            i = !0,
                            d = !1;
                        try {
                            if (o = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                i = !1
                            } else
                                for (; !(i = (n = o.call(r)).done) && (u.push(n.value), u.length !== t); i = !0);
                        } catch (e) {
                            d = !0, a = e
                        } finally {
                            try {
                                if (!i && null != r.return && (c = r.return(), Object(c) !== c)) return
                            } finally {
                                if (d) throw a
                            }
                        }
                        return u
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Nt(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? Nt(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Nt(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var At = function(e, t, r, n) {
                    return new(r || (r = Promise))((function(a, o) {
                        function c(e) {
                            try {
                                i(n.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function u(e) {
                            try {
                                i(n.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof r ? t : new r((function(e) {
                                e(t)
                            }))).then(c, u)
                        }
                        i((n = n.apply(e, t || [])).next())
                    }))
                },
                _t = function(e) {
                    var t = e.productGroups,
                        r = e.products,
                        c = e.optionProductDetails,
                        u = e.customerOrders,
                        d = e.optionProductOrders,
                        p = e.isPartnerClient,
                        m = e.disableBtn,
                        b = void 0 !== m && m,
                        I = e.onRefresh,
                        E = Object(l.a)().t,
                        v = Object(y.b)(),
                        O = Object(o.h)(),
                        N = Object(pt.c)(),
                        A = Ot(Object(n.useState)(), 2),
                        _ = A[0],
                        S = A[1],
                        T = u ? E("purchase.products.btn.changeReservation") : "BEFORE" === t.productStatus ? E("purchase.products.plan.trialApply.btn") : E("purchase.products.paid.apply.btn");
                    return a.a.createElement("div", {
                        key: t.productGroupId,
                        className: "product_card"
                    }, a.a.createElement("div", {
                        className: "prod_header"
                    }, a.a.createElement("strong", {
                        className: Y()("title", st.a[t.productGroupId])
                    }, P.d[t.productGroupId]), a.a.createElement("p", {
                        className: "description"
                    }, Object(st.f)(t.productGroupId))), a.a.createElement("div", {
                        className: "plan_cover"
                    }, a.a.createElement("span", {
                        className: "current"
                    }, function(e, t) {
                        var r = e.productGroupId,
                            n = t.filter((function(e) {
                                return e.productGroupId === r
                            })).map((function(e) {
                                return e.priceInfo.yearlyPrice
                            }));
                        return Object(h.o)(r) ? a.a.createElement(s.a, {
                            i18nKey: "purchase.product.card.price.licenseMonth",
                            components: [a.a.createElement("em", {
                                className: "price"
                            })],
                            values: {
                                unitPrice: n.length > 0 ? Object(H.a)(Math.min.apply(Math, n)) : 0
                            }
                        }) : a.a.createElement(s.a, {
                            i18nKey: r === h.e.NOTE_AI ? "purchase.product.card.price.month.jp" : "purchase.product.card.price.memberMonth.JP",
                            components: [a.a.createElement("em", {
                                className: "price"
                            })],
                            values: {
                                planPrice: n.length > 0 ? Object(H.a)(Math.min.apply(Math, n)) : 0
                            },
                            context: f.a.ENT_LINE_TAIWAN ? "TWD" : void 0
                        })
                    }(t, r)), a.a.createElement(s.a, {
                        i18nKey: "purchase.product.card.plan.btn",
                        components: [a.a.createElement(i.b, {
                            key: "link",
                            className: "link_plan",
                            onClick: function() {
                                return v.open(Object(st.e)(t.productGroupId))
                            }
                        })]
                    })), a.a.createElement("div", {
                        className: "spec_cover"
                    }, a.a.createElement("ul", {
                        className: "plan_spec"
                    }, Object(st.d)(t).map((function(e, t) {
                        return a.a.createElement("li", {
                            key: t
                        }, e)
                    }))), !p && a.a.createElement("div", {
                        className: "apply_cover"
                    }, u && a.a.createElement("span", {
                        className: "reserve_date"
                    }, a.a.createElement(s.a, {
                        i18nKey: "purchase.products.inuse.PaidResv.date",
                        values: {
                            reservDate: ue.DateTime.fromFormat(u.applyDate, "yyyy-MM-dd").toFormat("yyyy.MM.dd")
                        }
                    })), a.a.createElement(i.d, {
                        label: T,
                        className: Y()("lwds_size_large", {
                            lwds_button_contain: ["BEFORE", "DELETED"].includes(t.productStatus)
                        }),
                        onClick: function() {
                            return At(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var r;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (r = t.productGroupId, !u) {
                                                e.next = 5;
                                                break
                                            }
                                            S({
                                                customerOrders: u,
                                                optionProductOrders: d,
                                                optionProductDetails: c
                                            }), e.next = 9;
                                            break;
                                        case 5:
                                            return e.next = 7, N();
                                        case 7:
                                            e.sent && O.push({
                                                pathname: "/billing/apply-product/".concat(r),
                                                state: {
                                                    productGroupId: r
                                                }
                                            });
                                        case 9:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        },
                        disabled: b
                    }))), _ && a.a.createElement(ht, {
                        data: _,
                        onClose: function(e) {
                            S(void 0), e && I(!0)
                        }
                    }))
                },
                St = r(1744),
                Tt = r(2282);

            function gt(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, a, o, c, u = [],
                            i = !0,
                            d = !1;
                        try {
                            if (o = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                i = !1
                            } else
                                for (; !(i = (n = o.call(r)).done) && (u.push(n.value), u.length !== t); i = !0);
                        } catch (e) {
                            d = !0, a = e
                        } finally {
                            try {
                                if (!i && null != r.return && (c = r.return(), Object(c) !== c)) return
                            } finally {
                                if (d) throw a
                            }
                        }
                        return u
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Pt(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? Pt(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Pt(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var Ct = function(e, t, r, n) {
                    return new(r || (r = Promise))((function(a, o) {
                        function c(e) {
                            try {
                                i(n.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function u(e) {
                            try {
                                i(n.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof r ? t : new r((function(e) {
                                e(t)
                            }))).then(c, u)
                        }
                        i((n = n.apply(e, t || [])).next())
                    }))
                },
                Rt = function() {
                    var e = Object(l.a)().t,
                        t = Object(v.f)(),
                        r = Object(c.e)().data,
                        o = r.partnership,
                        u = r.domainStatusCode,
                        p = m.e.WAIT === u,
                        f = m.e.WITHDRAW_STANDBY === u,
                        I = Object(St.d)(),
                        E = I.productGroups,
                        y = I.products,
                        O = I.subscriptions,
                        N = I.optionProductOrders,
                        _ = I.optionProductDetails,
                        S = gt(Object(n.useState)([]), 2),
                        T = S[0],
                        g = S[1],
                        P = gt(Object(n.useState)([]), 2),
                        C = P[0],
                        R = P[1],
                        j = gt(Object(n.useState)(!1), 2),
                        D = j[0],
                        G = j[1],
                        L = E.filter((function(e) {
                            var t = e.productStatus,
                                r = e.productGroupId;
                            return "USING" !== t && r !== h.e.AISTUDIO
                        })),
                        w = function() {
                            return Ct(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var t;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.prev = 0, e.next = 3, Promise.all(O.map((function(e) {
                                                return Ct(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                                    var r, n, a, o, c, u, i;
                                                    return regeneratorRuntime.wrap((function(t) {
                                                        for (;;) switch (t.prev = t.next) {
                                                            case 0:
                                                                return t.next = 2, b.g.getRenewal(e.subscriptionId).catch((function() {
                                                                    return {
                                                                        data: void 0
                                                                    }
                                                                }));
                                                            case 2:
                                                                return r = t.sent.data, t.next = 5, b.g.getOptionProducts(e.subscriptionId);
                                                            case 5:
                                                                return n = t.sent, a = [], n.forEach((function(t) {
                                                                    return Ct(void 0, void 0, void 0, regeneratorRuntime.mark((function r() {
                                                                        return regeneratorRuntime.wrap((function(r) {
                                                                            for (;;) switch (r.prev = r.next) {
                                                                                case 0:
                                                                                    return r.t0 = a, r.next = 3, b.g.getOptionProductRenewal(e.subscriptionId, t.optionProductId);
                                                                                case 3:
                                                                                    r.t1 = r.sent.data, r.t0.push.call(r.t0, r.t1);
                                                                                case 5:
                                                                                case "end":
                                                                                    return r.stop()
                                                                            }
                                                                        }), r)
                                                                    })))
                                                                })), t.next = 10, Promise.all(n.map((function(e) {
                                                                    return Ct(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                                                        var r;
                                                                        return regeneratorRuntime.wrap((function(t) {
                                                                            for (;;) switch (t.prev = t.next) {
                                                                                case 0:
                                                                                    if (e.optionProductId !== h.d.TRANSITION_TIME_ADD_TYPE1_MONTHLY) {
                                                                                        t.next = 5;
                                                                                        break
                                                                                    }
                                                                                    return t.next = 3, b.g.getLastOptionProductUsages(e.optionProductId);
                                                                                case 3:
                                                                                    return r = t.sent, t.abrupt("return", Object.assign(Object.assign({}, e), {
                                                                                        lastUsage: r
                                                                                    }));
                                                                                case 5:
                                                                                    return t.abrupt("return", e);
                                                                                case 6:
                                                                                case "end":
                                                                                    return t.stop()
                                                                            }
                                                                        }), t)
                                                                    })))
                                                                })));
                                                            case 10:
                                                                return o = t.sent, t.next = 13, b.g.getSubscriptionOrder(e.subscriptionId).catch((function() {}));
                                                            case 13:
                                                                return c = t.sent, t.next = 16, lt.h.getLicenseUserCount(e.productId);
                                                            case 16:
                                                                return u = t.sent.totalCount, t.next = 19, lt.h.getLicenseUserCount(e.productId);
                                                            case 19:
                                                                return i = t.sent.totalCount, t.abrupt("return", {
                                                                    productId: e.productId,
                                                                    renewal: r,
                                                                    optionProducts: o,
                                                                    optionProductRenewals: a,
                                                                    subscriptionOrders: null == c ? void 0 : c.data,
                                                                    licenseCount: u,
                                                                    assignedLicenseCount: i
                                                                });
                                                            case 21:
                                                            case "end":
                                                                return t.stop()
                                                        }
                                                    }), t)
                                                })))
                                            })));
                                        case 3:
                                            return t = e.sent, g(t), e.t0 = R, e.next = 8, b.g.getCustomerOrders();
                                        case 8:
                                            e.t1 = e.sent.data.customerOrders, (0, e.t0)(e.t1);
                                        case 10:
                                            return e.prev = 10, G(!0), e.finish(10);
                                        case 13:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e, null, [
                                    [0, , 10, 13]
                                ])
                            })))
                        };
                    return Object(n.useEffect)((function() {
                        w()
                    }), [O]), a.a.createElement(v.c, {
                        breadcrumbs: [{
                            label: e("gnb.purchase_billing")
                        }]
                    }, a.a.createElement(v.b, {
                        className: "upgrade",
                        title: d.a.t("lnb.purchase.product"),
                        guide: "/bill-product-qm"
                    }, D && a.a.createElement("div", {
                        className: "contents_body"
                    }, o && a.a.createElement("p", {
                        className: "note_partners"
                    }, a.a.createElement(s.a, {
                        i18nKey: "purchase.products.partner.title",
                        components: [a.a.createElement(i.b, {
                            className: "link",
                            onClick: Object(A.a)((function() {
                                t.push("/partners")
                            }))
                        })]
                    })), L.length > 0 && a.a.createElement(a.a.Fragment, null, a.a.createElement("div", {
                        className: "sub_header"
                    }, a.a.createElement("h4", {
                        className: "sub_title"
                    }, d.a.t("purchase.products.finish.desc"))), a.a.createElement("div", {
                        className: "product_list"
                    }, a.a.createElement("div", {
                        className: "card_cover"
                    }, L.map((function(e) {
                        return a.a.createElement(_t, {
                            key: "".concat(e.productGroupId, "_apply_product"),
                            productGroups: e,
                            products: y.filter((function(t) {
                                return t.productGroupId === e.productGroupId
                            })),
                            optionProductDetails: _.filter((function(t) {
                                return t.productGroupId === e.productGroupId
                            })),
                            customerOrders: C.find((function(t) {
                                var r = t.productId;
                                return Object(h.i)(r) === e.productGroupId
                            })),
                            optionProductOrders: N,
                            isPartnerClient: o,
                            disableBtn: p || f,
                            onRefresh: function(e) {
                                return e ? window.location.reload() : w()
                            }
                        })
                    }))), a.a.createElement("div", {
                        className: "btn_cover"
                    }, a.a.createElement("ul", {
                        className: "lw_note_list"
                    }, a.a.createElement("li", null, e("purchase.product.trial.noPay")), a.a.createElement("li", null, e("purchase.product.paidInfo")))))), (null == T ? void 0 : T.length) > 0 && a.a.createElement(Tt.a, {
                        title: e("purchase.products.inUse.title"),
                        data: T,
                        products: y,
                        optionProductDetails: _,
                        subscriptions: O,
                        optionProductOrders: N,
                        onRefresh: function(e) {
                            return e ? window.location.reload() : w()
                        },
                        isPartnerClient: o,
                        disableBtn: p || f
                    }))))
                },
                jt = r(2173);

            function Dt(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, a, o, c, u = [],
                            i = !0,
                            d = !1;
                        try {
                            if (o = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                i = !1
                            } else
                                for (; !(i = (n = o.call(r)).done) && (u.push(n.value), u.length !== t); i = !0);
                        } catch (e) {
                            d = !0, a = e
                        } finally {
                            try {
                                if (!i && null != r.return && (c = r.return(), Object(c) !== c)) return
                            } finally {
                                if (d) throw a
                            }
                        }
                        return u
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Gt(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? Gt(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Gt(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var Lt, wt = function(e, t, r, n) {
                    return new(r || (r = Promise))((function(a, o) {
                        function c(e) {
                            try {
                                i(n.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function u(e) {
                            try {
                                i(n.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof r ? t : new r((function(e) {
                                e(t)
                            }))).then(c, u)
                        }
                        i((n = n.apply(e, t || [])).next())
                    }))
                },
                kt = function() {
                    var e = Object(o.h)(),
                        t = Object(o.i)().state.productGroupId,
                        r = Dt(Object(n.useState)([]), 2),
                        c = r[0],
                        u = r[1];
                    return Object(n.useEffect)((function() {
                        wt(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                            var t, r, n, a, o, c;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.t0 = Promise, e.next = 3, b.g.getProductGroups();
                                    case 3:
                                        return e.t1 = e.sent, e.next = 6, b.g.getCustomerOrders();
                                    case 6:
                                        return e.t2 = e.sent.data.customerOrders, e.t3 = [e.t1, e.t2], e.next = 10, e.t0.all.call(e.t0, e.t3);
                                    case 10:
                                        t = e.sent, r = Dt(t, 2), n = r[0], a = r[1], o = a.filter((function(e) {
                                            return e.type === b.a.APPLY
                                        })).map((function(e) {
                                            return Object(D.a)(e.productId)
                                        })), c = n.filter((function(e) {
                                            return "DELETED" === e.productStatus && !o.includes(e.productGroupId) && e.productGroupId !== h.e.NOTE_AI
                                        })).map((function(e) {
                                            return e.productGroupId
                                        })), u(c);
                                    case 17:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    }), []), a.a.createElement(a.a.Fragment, null, a.a.createElement("div", {
                        className: "lwds_empty_nofunc"
                    }, a.a.createElement("strong", {
                        className: "lwds_empty_title"
                    }, d.a.t("purchase.products.finish.title")), a.a.createElement("p", {
                        className: "lwds_empty_desc"
                    }, d.a.t("purchase.products.finish.desc")), a.a.createElement("i", {
                        className: "lwds_icon_nofunc"
                    }), Object(D.j)(t) && a.a.createElement(s.a, {
                        i18nKey: "purchase.products.finish.license.btn",
                        components: [a.a.createElement(i.b, {
                            className: "lwds_empty_link",
                            onClick: Object(A.a)((function() {
                                e.push("/billing/license-manage#detail/".concat(t))
                            }))
                        })]
                    }), a.a.createElement(s.a, {
                        i18nKey: "purchase.products.finish.usingProduct.btn",
                        components: [a.a.createElement(i.b, {
                            className: "lwds_empty_link",
                            onClick: Object(A.a)((function() {
                                e.push("/billing/usage-status")
                            }))
                        })]
                    })), c.length > 0 && a.a.createElement(jt.a, {
                        title: d.a.t("purchase.products.finish.recProduct.title"),
                        data: c
                    }))
                },
                Mt = function(e) {
                    var t = e.navigator,
                        r = Object(St.d)().step;
                    return a.a.createElement("div", {
                        className: "step_navigator"
                    }, a.a.createElement("ul", null, t.map((function(e) {
                        return a.a.createElement("li", {
                            className: Y()({
                                current: r === e.step,
                                passed: r > e.step
                            }),
                            key: e.step
                        }, e.label)
                    }))))
                },
                xt = function(e) {
                    var t, r = e.currentSubscription,
                        n = e.optionProductDetails,
                        o = e.optionProductDetail,
                        c = e.shareStorage,
                        u = e.hideIcon,
                        d = void 0 !== u && u,
                        p = e.selected,
                        m = e.rangeOptionSelectId,
                        I = e.buttonName,
                        v = e.unavailable,
                        O = e.disabled,
                        N = e.using,
                        A = e.onSelect,
                        _ = e.additionalButton,
                        T = e.children,
                        g = Object(l.a)().t,
                        C = Object(y.b)(),
                        R = Object(St.d)(),
                        j = R.productGroups,
                        D = R.optionProducts,
                        G = !!r && ![b.e.FREE, b.e.FREE_LICENSE, b.e.TRIAL, b.e.TRIAL_LICENSE].includes(r.plan),
                        L = j.some((function(e) {
                            var t = e.productGroupId,
                                r = e.productStatus;
                            return o.productGroupId === t && "DELETED" === r
                        })),
                        w = D.some((function(e) {
                            return e.optionProductId === o.optionProductId && "TRIAL" === e.plan
                        })) ? "TRIAL" : "USING" === o.productStatus ? "USING" : Object(h.n)(o.optionProductId) || G || L || "BEFORE" !== o.productStatus ? "NONE" : "BEFORE",
                        k = Object(St.d)().planPeriod,
                        M = (Object(h.n)(o.optionProductId) && n.find((function(e) {
                            var t = e.subOptionId;
                            return m === t
                        })) || o).priceInfo[[b.e.ANNUAL, b.e.ANNUAL_LICENSE].includes(k) ? "yearlyPrice" : "monthlyPrice"];
                    return a.a.createElement("div", {
                        className: Y()("plan_card", {
                            selected: p,
                            unavailable: v,
                            using: N
                        })
                    }, a.a.createElement("div", {
                        className: "head"
                    }, !d && a.a.createElement("span", {
                        className: Y()("thumbnail", st.a[o.optionProductId])
                    }), a.a.createElement("strong", {
                        className: "plan_name"
                    }, P.a[o.subOptionId]), a.a.createElement(Ie, {
                        optionProductId: o.optionProductId,
                        subOptionId: o.subOptionId
                    }), "TRIAL" === w && a.a.createElement("span", {
                        className: "badge blue"
                    }, g("purchase.products.trial.tag")), (t = o.optionProductId, (!Object(h.n)(t) && !Object(fe.b)(t) && !Object(h.k)(t) || h.d.CSTALK_S === t) && "BEFORE" === w && a.a.createElement("span", {
                        className: "badge green"
                    }, g("purchase.products.trialAvailable.tag"))), o.optionProductId === h.d.SHARED_STORAGE && c && a.a.createElement("div", {
                        className: "usage"
                    }, g("purchase.products.sharedStorage.usageTitle"), a.a.createElement(s.a, {
                        i18nKey: c.usedQuota >= Ne.a ? "purchase.products.sharedStorage.usage2" : "purchase.products.sharedStorage.usageGB2",
                        values: {
                            n: Object(Oe.g)(c.usedQuota, c.usedQuota >= Ne.a ? "TB" : "GB")
                        },
                        components: [a.a.createElement("span", {
                            key: "0",
                            className: c.usedQuota / c.totalQuota >= .8 ? "point_red" : ""
                        })]
                    }), " / ", a.a.createElement(s.a, {
                        i18nKey: c.totalQuota >= Ne.a ? "purchase.products.sharedStorage.usage2" : "purchase.products.sharedStorage.usageGB2",
                        values: {
                            n: Object(Oe.g)(c.totalQuota, c.totalQuota >= Ne.a ? "TB" : "GB")
                        },
                        components: [a.a.createElement("span", {
                            key: "0",
                            className: "total"
                        })]
                    }), c.usedQuota / c.totalQuota >= .8 && a.a.createElement(a.a.Fragment, null, " ", a.a.createElement(i.c, {
                        icon: a.a.createElement(i.b, {
                            className: "ico_warn_tip"
                        })
                    }, a.a.createElement(i.c.Message, null, g("usagestatus.common.sstg.tooltip"))))), a.a.createElement("p", {
                        className: "description"
                    }, Object(pt.a)(o.subOptionId).map((function(e, t) {
                        return a.a.createElement(a.a.Fragment, null, a.a.createElement(s.a, {
                            key: "".concat(o.subOptionId, "_").concat(e),
                            i18nKey: e
                        }), t < Object(pt.a)(o.subOptionId).length - 1 && a.a.createElement("br", null))
                    })), Object(S.d)(o.subOptionId) && a.a.createElement(a.a.Fragment, null, " ", a.a.createElement(i.b, {
                        className: "link",
                        onClick: function() {
                            C.open("".concat(E.a.GUIDE_DOCS_URL, "/bill-product-dp-detail"))
                        }
                    }, g("pay.usagestatus.dashboard.btn.viewdetail")))), T), a.a.createElement("div", {
                        className: "price_cover"
                    }, Object(h.n)(o.optionProductId) ? a.a.createElement("em", {
                        className: "price"
                    }, a.a.createElement(s.a, {
                        i18nKey: "purchase.products.panel.unitPrice.JP",
                        values: {
                            unitPrice: Object(H.a)(M)
                        },
                        context: f.a.ENT_LINE_TAIWAN ? "TWD" : void 0
                    })) : a.a.createElement(s.a, {
                        i18nKey: "purchase.products.option.unitPrice.pieces.JP",
                        components: [a.a.createElement("em", {
                            className: "price"
                        })],
                        values: {
                            unitPrice: Object(H.a)(M)
                        },
                        context: f.a.ENT_LINE_TAIWAN ? "TWD" : void 0
                    })), a.a.createElement("div", {
                        className: "pick_btn_cover"
                    }, a.a.createElement("button", {
                        type: "button",
                        className: Y()("btn_pick_plan", {
                            on: p,
                            unavailable: !O && v,
                            disabled: N || O
                        }),
                        onClick: function() {
                            v || A(o.optionProductId, Object(h.n)(o.optionProductId) ? m : o.subOptionId)
                        },
                        disabled: N || v || O
                    }, I)), _)
                },
                Vt = function(e, t) {
                    return e && e.productId === h.f.WORKS_FREE || e && [b.e.TRIAL, b.e.TRIAL_LICENSE].includes(e.planPeriod) && Object(h.n)(t.optionProductId) || e && !t.availableProductIds.includes(e.productId)
                },
                Ut = function(e, t, r) {
                    return null === e && r.availableProductIds.every((function(e) {
                        return !t.some((function(t) {
                            var r = t.productId,
                                n = t.status;
                            return r === e && n === b.f.ACTIVE
                        }))
                    }))
                },
                Ft = function(e) {
                    var t, r = Object(l.a)().t,
                        o = e.currentSubscription,
                        c = e.optionProductDetails,
                        u = e.shareStorage,
                        i = e.onSelect,
                        d = Object(St.d)(),
                        s = d.selectedBasicProduct,
                        p = d.selectedOptionProduct,
                        m = d.subscriptions,
                        f = d.optionProducts,
                        I = d.optionProductOrders,
                        E = I.some((function(e) {
                            var t = e.optionProductId;
                            return Object(h.i)(t) === Object(h.i)(c[0].optionProductId)
                        })),
                        v = I.find((function(e) {
                            return e.optionProductId === c[0].optionProductId && e.type !== b.c.CANCEL
                        })),
                        y = Object(n.useCallback)((function(e) {
                            var t = f.some((function(t) {
                                var r = t.status,
                                    n = t.subOptionId;
                                return "ACTIVE" === r && n === e.subOptionId
                            }));
                            return v && !t ? r("purchase.products.plan.scheduled.btn") : !Object(h.n)(e.optionProductId) && t ? r("purchase.products.plan.inuse.btn") : (null == p ? void 0 : p.some((function(t) {
                                return t.subOptionId === e.subOptionId
                            }))) ? r("purchase.products.plan.selected.btn") : r("purchase.products.plan.select.active.btn")
                        }), [f, v, p, r]);
                    return c.length < 1 ? null : a.a.createElement(xt, {
                        currentSubscription: o,
                        optionProductDetails: c,
                        optionProductDetail: c[0],
                        shareStorage: u,
                        unavailable: (t = c[0], Vt(s, t) || !!v || E || Ut(s, m, c[0])),
                        using: function(e) {
                            return !Object(h.n)(e.optionProductId) && "USING" === e.productStatus || !!v
                        }(c[0]),
                        selected: null == p ? void 0 : p.some((function(e) {
                            return e.subOptionId === c[0].subOptionId
                        })),
                        buttonName: y(c[0]),
                        onSelect: i
                    })
                };

            function Kt(e) {
                return (Kt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function Yt(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Kt(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != Kt(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Kt(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            var Ht = (Yt(Lt = {}, h.f.WORKS_FREE, [d.a.t("gsaas.lw.fr1"), d.a.t("gsaas.lw.fr2"), d.a.t("gsaas.lw.fr3"), d.a.t("gsaas.lw.fr4"), d.a.t("gsaas.lw.fr5")]), Yt(Lt, h.f.WORKS_STANDARD, [d.a.t("gsaas.lw.std1"), d.a.t("gsaas.lw.std2"), d.a.t("gsaas.lw.std3"), d.a.t("gsaas.lw.std4"), d.a.t("gsaas.lw.std5"), d.a.t("gsaas.lw.std6")]), Yt(Lt, h.f.WORKS_STANDARD_TRIAL, [d.a.t("gsaas.lw.std1"), d.a.t("gsaas.lw.std2"), d.a.t("gsaas.lw.std3"), d.a.t("gsaas.lw.std4"), d.a.t("gsaas.lw.std6")]), Yt(Lt, h.f.WORKS_ADVANCED, [d.a.t("gsaas.lw.adv1"), d.a.t("gsaas.lw.adv2"), d.a.t("gsaas.lw.adv3"), d.a.t("gsaas.lw.adv4"), d.a.t("gsaas.lw.adv5"), d.a.t("gsaas.lw.adv6"), d.a.t("gsaas.lw.adv7"), d.a.t("gsaas.lw.adv8")]), Yt(Lt, h.f.WORKS_ADVANCED_TRIAL, [d.a.t("gsaas.lw.adv1"), d.a.t("gsaas.lw.adv2"), d.a.t("gsaas.lw.adv3"), d.a.t("gsaas.lw.adv4"), d.a.t("gsaas.lw.adv5"), d.a.t("gsaas.lw.adv6"), d.a.t("gsaas.lw.adv7"), d.a.t("gsaas.lw.adv8")]), Yt(Lt, h.f.ROGER_FREE, [d.a.t("gsaas.roger.fr1"), d.a.t("gsaas.roger.fr2"), d.a.t("gsaas.roger.fr3"), d.a.t("gsaas.roger.fr4")]), Yt(Lt, h.f.ROGER_STANDARD, [d.a.t("gsaas.roger.std1"), d.a.t("gsaas.roger.std2"), d.a.t("gsaas.roger.std3"), d.a.t("gsaas.roger.std4"), d.a.t("gsaas.roger.std5")]), Yt(Lt, h.f.ROGER_STANDARD_TRIAL, [d.a.t("gsaas.roger.std1"), d.a.t("gsaas.roger.std2"), d.a.t("gsaas.roger.std3"), d.a.t("gsaas.roger.std4"), d.a.t("gsaas.roger.std5")]), Yt(Lt, h.f.ROGER_ADVANCED, [d.a.t("gsaas.roger.adv1"), d.a.t("gsaas.roger.adv2"), d.a.t("gsaas.roger.adv3"), d.a.t("gsaas.roger.adv4"), d.a.t("gsaas.roger.adv6"), d.a.t("gsaas.roger.adv7")]), Yt(Lt, h.f.ROGER_ADVANCED_TRIAL, [d.a.t("gsaas.roger.adv1"), d.a.t("gsaas.roger.adv2"), d.a.t("gsaas.roger.adv3"), d.a.t("gsaas.roger.adv4"), d.a.t("gsaas.roger.adv6"), d.a.t("gsaas.roger.adv7")]), Yt(Lt, h.f.AINOTE_FREE, [d.a.t("ainote.product.desc1"), d.a.t("ainote.product.desc2", {
                    n: 300
                }), d.a.t("ainote.product.desc3", {
                    n: 60
                }), d.a.t("ainote.product.desc4"), d.a.t("ainote.product.desc5")]), Yt(Lt, h.f.AINOTE_SOLO, [d.a.t("ainote.product.desc6"), d.a.t("ainote.product.desc2", {
                    n: 600
                }), d.a.t("ainote.product.desc3", {
                    n: 180
                }), d.a.t("ainote.product.desc7", {
                    n: 12
                }), d.a.t("ainote.product.desc12"), d.a.t("ainote.product.desc5")]), Yt(Lt, h.f.AINOTE_SOLO_TRIAL, [d.a.t("ainote.product.desc6"), d.a.t("ainote.product.desc2", {
                    n: 600
                }), d.a.t("ainote.product.desc3", {
                    n: 180
                }), d.a.t("ainote.product.desc7", {
                    n: 12
                }), d.a.t("ainote.product.desc12"), d.a.t("ainote.product.desc5")]), Yt(Lt, h.f.AINOTE_TEAM, [d.a.t("ainote.product.desc8"), d.a.t("ainote.product.desc2", {
                    n: Object(H.a)(6e3)
                }), d.a.t("ainote.product.desc9"), d.a.t("ainote.product.desc3", {
                    n: 180
                }), d.a.t("ainote.product.desc7", {
                    n: 120
                }), d.a.t("ainote.product.desc12"), d.a.t("ainote.product.desc10")]), Yt(Lt, h.f.AINOTE_TEAM_TRIAL, [d.a.t("ainote.product.desc8"), d.a.t("ainote.product.desc2", {
                    n: Object(H.a)(6e3)
                }), d.a.t("ainote.product.desc9"), d.a.t("ainote.product.desc3", {
                    n: 180
                }), d.a.t("ainote.product.desc7", {
                    n: 120
                }), d.a.t("ainote.product.desc12"), d.a.t("ainote.product.desc10")]), Yt(Lt, h.f.AINOTE_BUSINESS, [d.a.t("ainote.product.desc11"), d.a.t("ainote.product.desc2", {
                    n: Object(H.a)(18e3)
                }), d.a.t("ainote.product.desc9"), d.a.t("ainote.product.desc3", {
                    n: 180
                }), d.a.t("ainote.product.desc7", {
                    n: 360
                }), d.a.t("ainote.product.desc12"), d.a.t("ainote.product.desc10")]), Yt(Lt, h.f.AINOTE_BUSINESS_TRIAL, [d.a.t("ainote.product.desc11"), d.a.t("ainote.product.desc2", {
                    n: Object(H.a)(18e3)
                }), d.a.t("ainote.product.desc9"), d.a.t("ainote.product.desc3", {
                    n: 180
                }), d.a.t("ainote.product.desc7", {
                    n: 360
                }), d.a.t("ainote.product.desc12"), d.a.t("ainote.product.desc10")]), Yt(Lt, h.f.AINOTE_ENTERPRISE, []), Yt(Lt, h.f.AINOTE_ENTERPRISE_TRIAL, []), Lt),
                Bt = function(e) {
                    var t, r, o, c = e.subscription,
                        u = e.product,
                        i = e.planPeriod,
                        l = e.onSelect,
                        p = e.popular,
                        m = void 0 !== p && p,
                        I = e.disabled,
                        E = void 0 !== I && I,
                        v = e.selected,
                        y = void 0 !== v && v,
                        O = e.buttonName,
                        N = e.reservation,
                        A = void 0 !== N && N,
                        _ = e.status,
                        S = e.licenseStepper,
                        T = e.children,
                        g = Object(St.d)(),
                        C = g.licenseCount,
                        R = g.setLicenseCount;
                    Object(n.useEffect)((function() {
                        (null == c ? void 0 : c.licenseCount) && R(c.licenseCount)
                    }), []);
                    var j = function(e) {
                        switch (e) {
                            case "DECREMENT":
                                C > 1 && R(C - 1);
                                break;
                            case "INCREMENT":
                                (C + 1).toString().length <= 7 && R(C + 1)
                        }
                    };
                    return a.a.createElement("div", {
                        className: Y()("plan_card", {
                            selected: y,
                            unavailable: E,
                            using: "TRIAL" === _ || "USING" === _ || A
                        })
                    }, a.a.createElement("div", {
                        className: "head"
                    }, a.a.createElement("strong", {
                        className: "plan_name"
                    }, P.b[u.productId]), "TRIAL" === _ && a.a.createElement("span", {
                        className: "badge blue"
                    }, d.a.t("purchase.products.trial.tag")), "BEFORE" === _ && a.a.createElement("span", {
                        className: "badge green"
                    }, d.a.t("purchase.products.trialAvailable.tag")), m && a.a.createElement("span", {
                        className: "popular_plan"
                    }, d.a.t("purchase.products.recommend"))), a.a.createElement("div", {
                        className: "price_cover"
                    }, a.a.createElement("em", {
                        className: "price"
                    }, d.a.t("purchase.products.panel.unitPriceJP", {
                        price: Object(H.a)([b.e.MONTHLY, b.e.MONTHLY_LICENSE].includes(i) ? null === (t = u.priceInfo) || void 0 === t ? void 0 : t.monthlyPrice : null === (r = u.priceInfo) || void 0 === r ? void 0 : r.yearlyPrice),
                        context: f.a.ENT_LINE_TAIWAN ? "TWD" : void 0
                    })), a.a.createElement("span", {
                        className: "description"
                    }, function(e, t) {
                        if (Object(h.o)(u.productGroupId)) switch (e) {
                            case "FREE":
                                return d.a.t("purchase.products.price.common");
                            default:
                                return [b.e.ANNUAL_LICENSE, b.e.ANNUAL].includes(t) ? a.a.createElement(s.a, {
                                    i18nKey: "purchase.products.price.common.annual.desc.license",
                                    components: [a.a.createElement("span", {
                                        className: "text_weak"
                                    })]
                                }) : a.a.createElement(s.a, {
                                    i18nKey: "purchase.products.price.common.monthly.desc.license",
                                    components: [a.a.createElement("span", {
                                        className: "text_weak"
                                    })]
                                })
                        }
                        if (Object(h.l)(u.productGroupId)) switch (e) {
                            case "FREE":
                                return d.a.t("metering.unit.domain.2");
                            default:
                                return [b.e.ANNUAL_LICENSE, b.e.ANNUAL].includes(t) ? a.a.createElement(a.a.Fragment, null, d.a.t("metering.unit.domain"), a.a.createElement(s.a, {
                                    i18nKey: "purchase.products.price.common.annual.desc.domain",
                                    components: [a.a.createElement("span", {
                                        className: "text_weak"
                                    })]
                                })) : a.a.createElement(a.a.Fragment, null, d.a.t("metering.unit.domain"), a.a.createElement(s.a, {
                                    i18nKey: "purchase.products.price.common.monthly.desc.domain",
                                    components: [a.a.createElement("span", {
                                        className: "text_weak"
                                    })]
                                }))
                        }
                        switch (e) {
                            case "FREE":
                                return d.a.t("purchase.products.collabo.free.price.desc");
                            default:
                                return [b.e.ANNUAL_LICENSE, b.e.ANNUAL].includes(t) ? a.a.createElement(s.a, {
                                    i18nKey: "purchase.products.price.common.annual.desc.license",
                                    components: [a.a.createElement("span", {
                                        className: "text_weak"
                                    })]
                                }) : a.a.createElement(s.a, {
                                    i18nKey: "purchase.products.price.common.monthly.desc",
                                    components: [a.a.createElement("span", {
                                        className: "text_weak"
                                    })]
                                })
                        }
                    }(u.productType, i))), S.show && a.a.createElement("div", {
                        className: "number_cover"
                    }, a.a.createElement("button", {
                        type: "button",
                        className: "controls decrement",
                        onClick: function() {
                            return j("DECREMENT")
                        },
                        disabled: S.disabled
                    }, a.a.createElement("i", {
                        className: "blind"
                    })), a.a.createElement("input", {
                        type: "number",
                        value: C,
                        className: "number_input",
                        onChange: function(e) {
                            var t = e.target.value;
                            if (!(t.length > 7)) {
                                var r = t || 0;
                                isFinite(r) && ("0" === (r = r.toString()) || r.includes(".") || (r = r.replace(/^0+/, "")), R(Number(r)))
                            }
                        },
                        onBlur: function(e) {
                            "0" === e.target.value && R(1)
                        },
                        disabled: S.disabled
                    }), a.a.createElement("button", {
                        type: "button",
                        className: "controls increment",
                        onClick: function() {
                            return j("INCREMENT")
                        },
                        disabled: S.disabled
                    }, a.a.createElement("i", {
                        className: "blind"
                    }))), a.a.createElement("div", {
                        className: "pick_btn_cover"
                    }, a.a.createElement("button", {
                        type: "button",
                        className: Y()("btn_pick_plan", {
                            on: y,
                            disabled: E
                        }),
                        onClick: function() {
                            E || l(u.productId)
                        }
                    }, O)), a.a.createElement("ul", {
                        className: "plan_spec"
                    }, null === (o = Ht[u.productId]) || void 0 === o ? void 0 : o.map((function(e, t) {
                        return a.a.createElement("li", {
                            key: u.productId + t
                        }, e)
                    }))), T)
                },
                Wt = function(e) {
                    var t = e.selected,
                        r = e.unavailable,
                        n = e.collapse,
                        o = e.children;
                    return a.a.createElement("div", {
                        className: Y()("combine_cards", {
                            selected: t,
                            unavailable: r,
                            collapse: n
                        })
                    }, o)
                };

            function Qt(e) {
                return (Qt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function $t(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Qt(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != Qt(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Qt(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }

            function Jt(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, a, o, c, u = [],
                            i = !0,
                            d = !1;
                        try {
                            if (o = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                i = !1
                            } else
                                for (; !(i = (n = o.call(r)).done) && (u.push(n.value), u.length !== t); i = !0);
                        } catch (e) {
                            d = !0, a = e
                        } finally {
                            try {
                                if (!i && null != r.return && (c = r.return(), Object(c) !== c)) return
                            } finally {
                                if (d) throw a
                            }
                        }
                        return u
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return zt(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? zt(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function zt(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var Xt = function(e, t, r, n) {
                    return new(r || (r = Promise))((function(a, o) {
                        function c(e) {
                            try {
                                i(n.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function u(e) {
                            try {
                                i(n.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof r ? t : new r((function(e) {
                                e(t)
                            }))).then(c, u)
                        }
                        i((n = n.apply(e, t || [])).next())
                    }))
                },
                Zt = function(e) {
                    var t = e.currentSubscription,
                        r = e.optionProductDetails,
                        o = e.canExpand,
                        u = e.onSelect,
                        i = Object(l.a)().t,
                        d = Object(c.e)().data.gsaasProducts,
                        s = Object(St.d)(),
                        p = s.selectedBasicProduct,
                        m = s.selectedOptionProduct,
                        f = s.subscriptions,
                        E = s.optionProducts,
                        v = s.optionProductOrders,
                        y = [h.d.CSTALK_S, h.d.CSTALK_M, h.d.CSTALK_L].reduce((function(e, t) {
                            var r, n, a, o;
                            return e[t] = (null !== (o = null !== (n = null === (r = null == v ? void 0 : v.find((function(e) {
                                return e.optionProductId === t
                            }))) || void 0 === r ? void 0 : r.itemCount) && void 0 !== n ? n : null === (a = E.find((function(e) {
                                return e.optionProductId === t
                            }))) || void 0 === a ? void 0 : a.itemCount) && void 0 !== o ? o : "").toString(), e
                        }), {}),
                        O = Jt(Object(n.useState)(y), 2),
                        N = O[0],
                        A = O[1],
                        _ = r.map((function(e) {
                            return e.optionProductId
                        })),
                        S = v.filter((function(e) {
                            var t = e.optionProductId,
                                r = e.type;
                            return _.includes(t) && r !== b.c.CANCEL
                        })),
                        T = Object(n.useCallback)((function(e) {
                            var t = S.some((function(t) {
                                    return t.optionProductId === e.optionProductId
                                })),
                                r = E.some((function(t) {
                                    var r = t.status,
                                        n = t.subOptionId;
                                    return "ACTIVE" === r && n === e.subOptionId
                                }));
                            return t ? i("purchase.products.plan.scheduled.btn") : r ? i("purchase.products.plan.inuse.btn") : (null == m ? void 0 : m.some((function(t) {
                                return t.subOptionId === e.subOptionId
                            }))) ? i("purchase.products.plan.selected.btn") : i("purchase.products.plan.select.active.btn")
                        }), [E, S, m, i]),
                        g = Object(n.useCallback)((function(e) {
                            return Ut(p, f, r[0]) || Vt(p, e) || !ce.a.isEmpty(S)
                        }), [r, S, p, f]),
                        C = d.has([h.f.WORKS_STANDARD_TRIAL, h.f.WORKS_ADVANCED_TRIAL]),
                        R = m.some((function(e) {
                            var t = e.optionProductId;
                            return Object(h.k)(t)
                        })),
                        j = Jt(Object(n.useState)(!0), 2),
                        D = j[0],
                        G = j[1],
                        L = function() {
                            G((function(e) {
                                return !e
                            }))
                        },
                        w = function(e, t) {
                            return Xt(void 0, void 0, void 0, regeneratorRuntime.mark((function r() {
                                var n;
                                return regeneratorRuntime.wrap((function(r) {
                                    for (;;) switch (r.prev = r.next) {
                                        case 0:
                                            if (!((n = Number(N[e])) > St.a || n < 1)) {
                                                r.next = 4;
                                                break
                                            }
                                            return r.next = 4, Object(I.a)((function(e, r) {
                                                return {
                                                    title: i("option.count.error.alert", {
                                                        optionProductName: P.a[t]
                                                    }),
                                                    description: i("cxtalk.purchase.count.alert.desc"),
                                                    onConfirm: r
                                                }
                                            }));
                                        case 4:
                                            u(e, t, N[e]);
                                        case 5:
                                        case "end":
                                            return r.stop()
                                    }
                                }), r)
                            })))
                        };
                    return Object(n.useEffect)((function() {
                        A(y)
                    }), [v, E]), a.a.createElement(Wt, {
                        collapse: D,
                        selected: R,
                        unavailable: g(r[0])
                    }, r.map((function(e) {
                        var n = e.optionProductId,
                            c = e.subOptionId,
                            d = S.find((function(e) {
                                return e.optionProductId === n
                            })),
                            l = "USING" === e.productStatus || !ce.a.isEmpty(d),
                            s = null == m ? void 0 : m.some((function(e) {
                                return e.subOptionId === c
                            })),
                            p = !C || e.optionProductId === h.d.CSTALK_S;
                        return a.a.createElement(xt, {
                            key: c,
                            currentSubscription: t,
                            optionProductDetails: r,
                            optionProductDetail: e,
                            hideIcon: c !== h.g.CSTALK_S,
                            unavailable: g(e),
                            using: "USING" === e.productStatus || !ce.a.isEmpty(d),
                            selected: s,
                            onSelect: w,
                            buttonName: T(e),
                            disabled: !p,
                            additionalButton: h.d.CSTALK_S === n && o && a.a.createElement("button", {
                                type: "button",
                                className: "btn_toggle_plan",
                                onClick: L
                            }, a.a.createElement("i", {
                                className: "blind"
                            }))
                        }, a.a.createElement(be, {
                            value: N[n],
                            onChangeValue: function(e) {
                                s && u(n, c), A((function(t) {
                                    return Object.assign(Object.assign({}, t), $t({}, n, e))
                                }))
                            },
                            unit: i("ainote.option.count"),
                            max: 999,
                            maxLength: 3,
                            placeholder: "0",
                            disabled: l || g(e) || !p
                        }))
                    })))
                },
                qt = function(e) {
                    var t = e.currentSubscription,
                        r = e.optionProductDetails,
                        o = e.onSelect,
                        c = Object(l.a)().t,
                        u = Object(St.d)(),
                        i = u.selectedBasicProduct,
                        d = u.selectedOptionProduct,
                        s = u.subscriptions,
                        p = u.optionProducts,
                        m = u.optionProductOrders,
                        f = m.find((function(e) {
                            return e.optionProductId === r[0].optionProductId && e.type !== b.c.CANCEL
                        })),
                        I = m.some((function(e) {
                            var t = e.optionProductId;
                            return Object(h.i)(t) === Object(h.i)(r[0].optionProductId)
                        })),
                        E = function(e) {
                            return e === h.g.DRIVE
                        },
                        v = function(e) {
                            return [h.g.DRIVE_PLUS_STANDARD, h.g.DRIVE_PLUS_ADVANCED].includes(e)
                        },
                        y = Object(n.useMemo)((function() {
                            return p.some((function(e) {
                                var t = e.status,
                                    r = e.subOptionId;
                                return "ACTIVE" === t && E(r)
                            }))
                        }), [p]),
                        O = Object(n.useMemo)((function() {
                            return p.some((function(e) {
                                var t = e.status,
                                    r = e.subOptionId;
                                return "ACTIVE" === t && v(r)
                            }))
                        }), [p]),
                        N = Object(n.useMemo)((function() {
                            return m.some((function(e) {
                                var t = e.subOptionId,
                                    r = e.type;
                                return t === h.g.DRIVE && r !== b.c.CANCEL
                            }))
                        }), [m]),
                        A = Object(n.useMemo)((function() {
                            return m.some((function(e) {
                                var t = e.subOptionId,
                                    r = e.type;
                                return [h.g.DRIVE_PLUS_STANDARD, h.g.DRIVE_PLUS_ADVANCED].includes(t) && r !== b.c.CANCEL
                            }))
                        }), [m]),
                        _ = Object(n.useCallback)((function(e) {
                            var t = p.some((function(t) {
                                var r = t.status,
                                    n = t.subOptionId;
                                return "ACTIVE" === r && n === e.subOptionId
                            }));
                            if (E(e.subOptionId)) {
                                if (N && !t) return c("purchase.products.plan.scheduled.btn");
                                if (y) return c("purchase.products.plan.inuse.btn")
                            }
                            if (v(e.subOptionId)) {
                                if (A && !t) return c("purchase.products.plan.scheduled.btn");
                                if (O) return c("purchase.products.plan.inuse.btn")
                            }
                            return (null == d ? void 0 : d.some((function(t) {
                                return t.subOptionId === e.subOptionId
                            }))) ? c("purchase.products.plan.selected.btn") : c("purchase.products.plan.select.active.btn")
                        }), [A, N, y, O, p, c]),
                        S = Object(n.useCallback)((function(e) {
                            return Vt(i, e) || !!f || I
                        }), [i, f, I]),
                        T = [h.f.WORKS_ADVANCED_TRIAL, h.f.WORKS_ADVANCED].includes(null == i ? void 0 : i.productId) || s.some((function(e) {
                            var t = e.productId,
                                r = e.status;
                            return [h.f.WORKS_ADVANCED_TRIAL, h.f.WORKS_ADVANCED].includes(t) && r === b.f.ACTIVE
                        })),
                        g = d.some((function(e) {
                            return e.optionProductId === h.d.DRIVE
                        })),
                        P = function(e, t) {
                            o(e, t)
                        };
                    return a.a.createElement(Wt, {
                        selected: g,
                        unavailable: S(r[0]) || Ut(i, s, r[0]) || y || !ce.a.isEmpty(f)
                    }, r.map((function(e) {
                        var n = e.subOptionId,
                            o = null == d ? void 0 : d.some((function(e) {
                                return e.subOptionId === n
                            }));
                        if (T) {
                            if (n === h.g.DRIVE_PLUS_STANDARD) return null
                        } else if (n === h.g.DRIVE_PLUS_ADVANCED) return null;
                        return a.a.createElement(xt, {
                            key: n,
                            currentSubscription: t,
                            optionProductDetails: r,
                            optionProductDetail: e,
                            hideIcon: n !== h.g.DRIVE,
                            selected: o,
                            unavailable: E(e.subOptionId) && (O || A) || g && !o || S(e) || Ut(i, s, e),
                            disabled: E(e.subOptionId) && (y || N) || v(e.subOptionId) && (O || A),
                            using: E(e.subOptionId) && (y || N) || v(e.subOptionId) && (O || A),
                            buttonName: _(e),
                            onSelect: P
                        })
                    })))
                };

            function er(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, a, o, c, u = [],
                            i = !0,
                            d = !1;
                        try {
                            if (o = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                i = !1
                            } else
                                for (; !(i = (n = o.call(r)).done) && (u.push(n.value), u.length !== t); i = !0);
                        } catch (e) {
                            d = !0, a = e
                        } finally {
                            try {
                                if (!i && null != r.return && (c = r.return(), Object(c) !== c)) return
                            } finally {
                                if (d) throw a
                            }
                        }
                        return u
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return tr(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? tr(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function tr(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var rr, nr = function(e) {
                    var t, r, o, c, u = e.currentSubscription,
                        i = e.optionProductDetails,
                        d = e.onSelect,
                        s = Object(l.a)().t,
                        p = Object(St.d)(),
                        m = p.selectedBasicProduct,
                        f = p.selectedOptionProduct,
                        E = p.subscriptions,
                        v = p.optionProducts,
                        y = p.optionProductOrders,
                        O = (null !== (c = null !== (r = null === (t = null == y ? void 0 : y.find((function(e) {
                            return e.optionProductId === i[0].optionProductId
                        }))) || void 0 === t ? void 0 : t.itemCount) && void 0 !== r ? r : null === (o = v.find((function(e) {
                            return e.optionProductId === i[0].optionProductId
                        }))) || void 0 === o ? void 0 : o.itemCount) && void 0 !== c ? c : "").toString(),
                        N = er(Object(n.useState)(O), 2),
                        A = N[0],
                        _ = N[1],
                        S = y.some((function(e) {
                            var t = e.optionProductId;
                            return Object(h.i)(t) === Object(h.i)(i[0].optionProductId)
                        })),
                        T = y.find((function(e) {
                            return e.optionProductId === i[0].optionProductId && e.type !== b.c.CANCEL
                        })),
                        g = function(e) {
                            return Vt(m, e) || !!T || S
                        },
                        C = function(e) {
                            return !Object(h.n)(e.optionProductId) && "USING" === e.productStatus || !!T
                        },
                        R = null == f ? void 0 : f.some((function(e) {
                            return e.subOptionId === i[0].subOptionId
                        })),
                        j = Object(n.useCallback)((function(e) {
                            var t = v.some((function(t) {
                                var r = t.status,
                                    n = t.subOptionId;
                                return "ACTIVE" === r && n === e.subOptionId
                            }));
                            return T && !t ? s("purchase.products.plan.scheduled.btn") : t ? s("purchase.products.plan.inuse.btn") : (null == f ? void 0 : f.some((function(t) {
                                return t.subOptionId === e.subOptionId
                            }))) ? s("purchase.products.plan.selected.btn") : s("purchase.products.plan.select.active.btn")
                        }), [v, T, f, s]);
                    return Object(n.useEffect)((function() {
                        _(O)
                    }), [O]), i.length < 1 ? null : a.a.createElement(xt, {
                        currentSubscription: u,
                        optionProductDetails: i,
                        optionProductDetail: i[0],
                        unavailable: g(i[0]) || Ut(m, E, i[0]),
                        using: C(i[0]),
                        selected: R,
                        buttonName: j(i[0]),
                        onSelect: function(e, t) {
                            if (!A || "0" === A) return Object(I.c)({
                                type: "alert",
                                title: s("option.count.error.alert", {
                                    optionProductName: P.a[i[0].subOptionId]
                                }),
                                description: s("option.count.error.desc"),
                                onConfirm: I.c.close
                            });
                            R && _(""), d(e, t, A)
                        }
                    }, a.a.createElement(be, {
                        value: A,
                        onChangeValue: function(e) {
                            R && d(i[0].optionProductId, i[0].subOptionId), _(e)
                        },
                        unit: s("ainote.option.count"),
                        max: 999,
                        maxLength: 3,
                        placeholder: "0",
                        disabled: !!C(i[0]) || !(!g(i[0]) && !Ut(m, E, i[0]))
                    }))
                },
                ar = function(e) {
                    var t = e.productGroupId,
                        r = e.optionProducts,
                        n = e.optionProductOrders,
                        c = Object(o.h)(),
                        u = Object(l.a)().t,
                        d = r.some((function(e) {
                            var r = e.productGroupId,
                                n = e.productStatus;
                            return r === t && "USING" === n
                        })),
                        p = n.some((function(e) {
                            var r = e.optionProductId,
                                n = e.type;
                            return Object(h.i)(r) === t && n !== b.c.CANCEL
                        }));
                    return d || p ? a.a.createElement("ul", {
                        className: "lw_note_list"
                    }, p && a.a.createElement("li", null, a.a.createElement(s.a, {
                        i18nKey: "purchase.products.plan.desc.common.optionReserv",
                        components: [a.a.createElement(i.b, {
                            className: "point_blue",
                            onClick: function() {
                                c.push("/billing/usage-status")
                            }
                        })]
                    })), p && h.e.WORKS === t && a.a.createElement("li", null, u("purchase.products.plan.desc.common.upgradeReservReset")), d && a.a.createElement("li", null, a.a.createElement(s.a, {
                        i18nKey: "purchase.add.guide",
                        components: [a.a.createElement(i.b, {
                            className: "point_blue",
                            onClick: function() {
                                c.push("/billing/usage-status")
                            }
                        })]
                    }))) : null
                };

            function or(e) {
                return (or = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function cr(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, a, o, c, u = [],
                            i = !0,
                            d = !1;
                        try {
                            if (o = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                i = !1
                            } else
                                for (; !(i = (n = o.call(r)).done) && (u.push(n.value), u.length !== t); i = !0);
                        } catch (e) {
                            d = !0, a = e
                        } finally {
                            try {
                                if (!i && null != r.return && (c = r.return(), Object(c) !== c)) return
                            } finally {
                                if (d) throw a
                            }
                        }
                        return u
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return ur(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? ur(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function ur(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }

            function ir(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != or(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != or(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == or(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            var dr = (ir(rr = {}, h.d.SHARED_STORAGE, h.g.SHARED_STORAGE_1TB), ir(rr, h.d.BUSINESS_CONTACT, h.g.BUSINESS_CONTACT_250K), rr),
                lr = function(e) {
                    var t, r, o, c, u = Object(l.a)().t,
                        d = e.currentSubscription,
                        s = e.optionProductDetails,
                        p = e.shareStorage,
                        m = e.onSelect,
                        f = Object(St.d)(),
                        I = f.selectedBasicProduct,
                        E = f.selectedOptionProduct,
                        v = f.setSelectedOptionProduct,
                        y = f.subscriptions,
                        O = f.optionProducts,
                        N = f.optionProductOrders,
                        A = cr(Object(n.useState)((ir(t = {}, h.d.SHARED_STORAGE, null), ir(t, h.d.BUSINESS_CONTACT, null), t)), 2),
                        _ = A[0],
                        S = A[1],
                        T = N.some((function(e) {
                            var t = e.optionProductId;
                            return Object(h.i)(t) === Object(h.i)(s[0].optionProductId)
                        })),
                        g = N.find((function(e) {
                            return e.optionProductId === s[0].optionProductId && e.type !== b.c.CANCEL
                        })),
                        C = function(e) {
                            return Vt(I, e) || !!g || T
                        },
                        R = function(e) {
                            return !Object(h.n)(e.optionProductId) && "USING" === e.productStatus || !!g
                        },
                        j = Object(n.useCallback)((function(e) {
                            var t = O.some((function(t) {
                                var r = t.status,
                                    n = t.subOptionId;
                                return "ACTIVE" === r && n === e.subOptionId
                            }));
                            return g && !t ? u("purchase.products.plan.scheduled.btn") : (null == E ? void 0 : E.some((function(t) {
                                return t.subOptionId === _[e.optionProductId]
                            }))) ? u("purchase.products.plan.selected.btn") : O.some((function(t) {
                                var r = t.subOptionId,
                                    n = t.status;
                                return r === _[e.optionProductId] && "ACTIVE" === n
                            })) ? u("purchase.products.plan.unable.btn") : u("purchase.products.plan.select.active.btn")
                        }), [O, _, g, E, u]);
                    return Object(n.useEffect)((function() {
                        var e, t, r;
                        S((ir(e = {}, h.d.SHARED_STORAGE, (null === (t = O.find((function(e) {
                            var t = e.optionProductId,
                                r = e.status;
                            return t === h.d.SHARED_STORAGE && "ACTIVE" === r
                        }))) || void 0 === t ? void 0 : t.subOptionId) || h.g.SHARED_STORAGE_1TB), ir(e, h.d.BUSINESS_CONTACT, (null === (r = O.find((function(e) {
                            var t = e.optionProductId,
                                r = e.status;
                            return t === h.d.BUSINESS_CONTACT && "ACTIVE" === r
                        }))) || void 0 === r ? void 0 : r.subOptionId) || h.g.BUSINESS_CONTACT_250K), e))
                    }), [O]), s.length < 1 ? null : a.a.createElement(xt, {
                        currentSubscription: d,
                        optionProductDetails: s,
                        optionProductDetail: s[0],
                        shareStorage: p,
                        unavailable: C(s[0]) || Ut(I, y, s[0]),
                        disabled: (c = s[0], Object(h.n)(c.optionProductId) && O.some((function(e) {
                            var t = e.subOptionId,
                                r = e.status;
                            return t === _[c.optionProductId] && "ACTIVE" === r
                        }))),
                        using: R(s[0]),
                        selected: null == E ? void 0 : E.some((function(e) {
                            return e.subOptionId === _[s[0].optionProductId]
                        })),
                        rangeOptionSelectId: null !== (r = _[s[0].optionProductId]) && void 0 !== r ? r : dr[s[0].optionProductId],
                        buttonName: j(s[0]),
                        onSelect: function(e, t) {
                            m(e, t)
                        }
                    }, a.a.createElement(i.p, {
                        options: s.map((function(e) {
                            var t = e.subOptionId,
                                r = e.productStatus,
                                n = e.productGrade,
                                a = O.find((function(e) {
                                    var t = e.optionProductId,
                                        r = e.status;
                                    return t === s[0].optionProductId && "ACTIVE" === r
                                })),
                                o = s.find((function(e) {
                                    return e.subOptionId === (null == a ? void 0 : a.subOptionId)
                                }));
                            return {
                                id: t,
                                label: "".concat(Object(P.f)(t)).concat("USING" === r ? "(".concat(u("purchase.products.plan.inuse.tag"), ")") : ""),
                                disabled: o && n < o.productGrade
                            }
                        })),
                        selectedId: null !== (o = _[s[0].optionProductId]) && void 0 !== o ? o : dr[s[0].optionProductId],
                        onSelect: function(e) {
                            var t, r, n = e.id;
                            return t = s[0].optionProductId, r = n, v((function(e) {
                                return Array.isArray(e) && e.some((function(e) {
                                    return e.optionProductId === t && e.subOptionId !== r
                                })) ? e.filter((function(e) {
                                    return e.optionProductId !== t
                                })) : e
                            })), void S((function(e) {
                                return Object.assign(Object.assign({}, e), ir({}, t, r))
                            }))
                        },
                        style: {
                            width: "200px"
                        },
                        disabled: R(s[0]) || C(s[0]) || Ut(I, y, s[0])
                    }))
                };

            function sr(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, a, o, c, u = [],
                            i = !0,
                            d = !1;
                        try {
                            if (o = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                i = !1
                            } else
                                for (; !(i = (n = o.call(r)).done) && (u.push(n.value), u.length !== t); i = !0);
                        } catch (e) {
                            d = !0, a = e
                        } finally {
                            try {
                                if (!i && null != r.return && (c = r.return(), Object(c) !== c)) return
                            } finally {
                                if (d) throw a
                            }
                        }
                        return u
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return pr(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? pr(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function pr(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var mr = function(e, t, r, n) {
                    return new(r || (r = Promise))((function(a, o) {
                        function c(e) {
                            try {
                                i(n.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function u(e) {
                            try {
                                i(n.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof r ? t : new r((function(e) {
                                e(t)
                            }))).then(c, u)
                        }
                        i((n = n.apply(e, t || [])).next())
                    }))
                },
                fr = [h.f.WORKS_STANDARD, h.f.WORKS_STANDARD_TRIAL, h.f.ROGER_ADVANCED, h.f.ROGER_ADVANCED_TRIAL],
                br = function(e) {
                    var t, r = e.productGroup,
                        u = Object(l.a)().t,
                        d = Object(o.h)(),
                        p = sr(Object(n.useState)(!1), 2),
                        m = p[0],
                        f = p[1],
                        E = Object(St.d)(),
                        v = E.productGroups,
                        y = E.products,
                        O = E.optionProductDetails,
                        N = E.subscriptions,
                        A = E.optionProductOrders,
                        _ = E.selectedBasicProduct,
                        S = E.setSelectedBasicProduct,
                        T = E.setSelectedOptionProduct,
                        g = E.planPeriod,
                        P = E.setPlanPeriod,
                        C = E.isFetching,
                        R = Object(c.e)().data.isDomainUse,
                        G = Object(n.useContext)(dt.a).checkDomainStatus,
                        L = y.filter((function(e) {
                            return e.productGroupId === r.productGroupId
                        })).filter((function(e) {
                            return e.productId !== h.f.CNT_ENT
                        })),
                        w = O.filter((function(e) {
                            return e.productGroupId === r.productGroupId
                        })).sort((function(e, t) {
                            var r, n;
                            return (null !== (r = ie.a[e.optionProductId]) && void 0 !== r ? r : -1) - (null !== (n = ie.a[t.optionProductId]) && void 0 !== n ? n : 0)
                        })),
                        k = w.reduce((function(e, t) {
                            var r = t.optionProductId;
                            return Object(D.d)(r) ? (e[h.d.CSTALK_S] ? e[h.d.CSTALK_S].push(t) : e[h.d.CSTALK_S] = [t], e) : (e[r] ? e[r].push(t) : e[r] = [t], e)
                        }), {}),
                        M = L.find((function(e) {
                            return t = N.find((function(t) {
                                var n = t.productId,
                                    a = t.status;
                                return Object(D.a)(n) === r.productGroupId && n === e.productId && [b.f.ACTIVE, b.f.SUSPENDED_TRIALEND].includes(a)
                            }))
                        })),
                        x = "PAY" === (null == M ? void 0 : M.productType),
                        V = "TRIAL" === (null == M ? void 0 : M.productType),
                        U = v.some((function(e) {
                            var t = e.productGroupId,
                                n = e.productStatus;
                            return r.productGroupId === t && "BEFORE" === n
                        })),
                        F = x && L.some((function(e) {
                            var t = e.productGroupId,
                                n = e.productGrade;
                            return t === r.productGroupId && n >= M.productGrade
                        })),
                        K = sr(Object(n.useState)(), 2),
                        Y = K[0],
                        H = K[1],
                        B = ![h.e.ROGER].includes(r.productGroupId);
                    Object(n.useEffect)((function() {
                        if (h.e.WORKS === r.productGroupId) try {
                            j.a.show(), b.g.getShareStorage().then((function(e) {
                                var t = e.data,
                                    r = t.usedQuota,
                                    n = t.totalQuota;
                                H({
                                    totalQuota: n,
                                    usedQuota: r
                                })
                            }))
                        } catch (e) {
                            H({
                                totalQuota: 0,
                                usedQuota: 0
                            })
                        } finally {
                            j.a.hide()
                        }
                        P([b.e.MONTHLY, b.e.MONTHLY_LICENSE].includes(null == t ? void 0 : t.plan) ? Object(D.j)(r.productGroupId) ? b.e.MONTHLY_LICENSE : b.e.MONTHLY : Object(D.j)(r.productGroupId) || h.e.WORKS === r.productGroupId ? b.e.ANNUAL_LICENSE : b.e.ANNUAL), F && f(!0)
                    }), [t, F, r.productGroupId, P]);
                    var W = function(e) {
                            var t = Object(D.f)(e.productId) || !U && !V ? e.productId : Object(D.b)(e.productId);
                            return M && e.productGrade < (null == M ? void 0 : M.productGrade) ? V && "FREE" === e.productType ? u("purchase.products.plan.trial.unable.btn") : u("purchase.products.plan.unable.btn") : t === (null == M ? void 0 : M.productId) ? u("purchase.products.plan.inuse.btn") : _ && _.productId === t ? u("purchase.products.plan.selected.btn") : U && "FREE" !== e.productType ? u("purchase.products.plan.trialApply.btn") : u("purchase.products.plan.select.active.btn")
                        },
                        Q = function(e, t, r) {
                            return mr(void 0, void 0, void 0, regeneratorRuntime.mark((function n() {
                                var a;
                                return regeneratorRuntime.wrap((function(n) {
                                    for (;;) switch (n.prev = n.next) {
                                        case 0:
                                            if (a = O.find((function(e) {
                                                    var r = e.subOptionId;
                                                    return t === r
                                                }))) {
                                                n.next = 3;
                                                break
                                            }
                                            return n.abrupt("return");
                                        case 3:
                                            T((function(n) {
                                                return Array.isArray(n) ? n.some((function(t) {
                                                    return t.optionProductId === e
                                                })) ? Object(D.i)(e) && !n.some((function(e) {
                                                    return e.subOptionId === t
                                                })) ? n.filter((function(t) {
                                                    return t.optionProductId !== e
                                                })).concat({
                                                    productGroupId: a.productGroupId,
                                                    optionProductId: e,
                                                    subOptionId: t,
                                                    avaiableProductIds: a.availableProductIds
                                                }) : n.filter((function(t) {
                                                    return t.optionProductId !== e
                                                })) : n.concat({
                                                    productGroupId: a.productGroupId,
                                                    optionProductId: e,
                                                    subOptionId: t,
                                                    avaiableProductIds: a.availableProductIds,
                                                    itemCount: r
                                                }) : [{
                                                    productGroupId: a.productGroupId,
                                                    optionProductId: e,
                                                    subOptionId: t,
                                                    avaiableProductIds: a.availableProductIds,
                                                    itemCount: r
                                                }]
                                            }));
                                        case 4:
                                        case "end":
                                            return n.stop()
                                    }
                                }), n)
                            })))
                        };
                    return !L.length || C || r.productGroupId === h.e.WORKS && !Y ? null : a.a.createElement(a.a.Fragment, null, a.a.createElement("div", {
                        className: "sub_header"
                    }, a.a.createElement("h4", {
                        className: "sub_title"
                    }, u("monthly.table.type.plan")), a.a.createElement("div", {
                        className: "plan_period"
                    }, a.a.createElement("span", {
                        className: "lwds_toggle_cover"
                    }, a.a.createElement("input", {
                        type: "checkbox",
                        className: "lwds_toggle",
                        id: "toggle_checked",
                        checked: [b.e.ANNUAL, b.e.ANNUAL_LICENSE].includes(g),
                        onChange: function() {
                            P((function(e) {
                                return [b.e.MONTHLY, b.e.MONTHLY_LICENSE].includes(e) ? Object(D.j)(r.productGroupId) || h.e.WORKS === r.productGroupId ? b.e.ANNUAL_LICENSE : b.e.ANNUAL : Object(D.j)(r.productGroupId) ? b.e.MONTHLY_LICENSE : b.e.MONTHLY
                            }))
                        },
                        disabled: m
                    }), a.a.createElement("label", {
                        htmlFor: "toggle_checked"
                    }, [b.e.MONTHLY, b.e.MONTHLY_LICENSE].includes(g) ? u("purchase.products.contract.monthly") : u("purchase.products.contract.annual")), a.a.createElement("span", {
                        className: "unchecked_value"
                    }, u("purchase.products.contract.monthly")), a.a.createElement("span", {
                        className: "checked_value"
                    }, u("purchase.products.contract.annual"), a.a.createElement("span", {
                        className: "bubble_sale"
                    }, u("purchase.products.plan.discount", {
                        discountRate: 20
                    })))))), a.a.createElement("div", {
                        className: "plan_list_cover"
                    }, L.filter((function(e) {
                        return "TRIAL" !== e.productType
                    })).map((function(e) {
                        var n = Object(D.f)(e.productId) || !U && !V ? e.productId : Object(D.b)(e.productId);
                        return a.a.createElement(Bt, {
                            key: e.productId,
                            subscription: t,
                            product: e,
                            planPeriod: g,
                            onSelect: function(t) {
                                return mr(void 0, void 0, void 0, regeneratorRuntime.mark((function r() {
                                    var n;
                                    return regeneratorRuntime.wrap((function(r) {
                                        for (;;) switch (r.prev = r.next) {
                                            case 0:
                                                if (n = Object(D.f)(e.productId) || !U && !V ? t : Object(D.b)(t), ![h.f.WORKS_ADVANCED, h.f.WORKS_ADVANCED_TRIAL].includes(n) || R) {
                                                    r.next = 11;
                                                    break
                                                }
                                                return r.next = 4, lt.h.checkIsDomainChanging();
                                            case 4:
                                                if (r.sent) {
                                                    r.next = 11;
                                                    break
                                                }
                                                return r.next = 8, Object(I.c)((function(e) {
                                                    return {
                                                        type: "alert",
                                                        title: u("advanced.domain.alert.title"),
                                                        description: u("advanced.domain.alert.desc"),
                                                        onConfirm: function() {
                                                            G((function(t) {
                                                                return e(t)
                                                            })), I.c.close()
                                                        },
                                                        onCancel: function() {
                                                            return e(!1)
                                                        }
                                                    }
                                                }));
                                            case 8:
                                                if (r.sent) {
                                                    r.next = 11;
                                                    break
                                                }
                                                return r.abrupt("return");
                                            case 11:
                                                S((function(e) {
                                                    return e && e.productId === n ? (T((function(e) {
                                                        return null == e ? void 0 : e.filter((function(e) {
                                                            return !e.avaiableProductIds.includes(n)
                                                        }))
                                                    })), null) : (T((function(e) {
                                                        return null == e ? void 0 : e.filter((function(e) {
                                                            return e.avaiableProductIds.includes(n)
                                                        }))
                                                    })), {
                                                        productId: n,
                                                        planPeriod: Object(D.f)(n) ? Object(D.j)(n) ? b.e.FREE_LICENSE : b.e.FREE : U || V ? Object(D.j)(n) ? b.e.TRIAL_LICENSE : b.e.TRIAL : g
                                                    })
                                                }));
                                            case 12:
                                            case "end":
                                                return r.stop()
                                        }
                                    }), r)
                                })))
                            },
                            popular: fr.includes(e.productId),
                            selected: !!_ && _.productId === n,
                            disabled: M && e.productGrade < M.productGrade || n === (null == M ? void 0 : M.productId) || V && "FREE" === e.productType,
                            buttonName: W(e),
                            status: (null == M ? void 0 : M.productId) === Object(D.b)(e.productId) ? "TRIAL" : n === (null == M ? void 0 : M.productId) ? "USING" : (U || V && M && e.productGrade > M.productGrade) && "FREE" !== e.productType ? "BEFORE" : "NONE",
                            licenseStepper: {
                                show: Object(D.j)(r.productGroupId) || !U && !V && b.e.ANNUAL_LICENSE === g && "FREE" !== e.productType,
                                disabled: F || (null == _ ? void 0 : _.productId) !== n
                            }
                        })
                    }))), a.a.createElement("ul", {
                        className: "lw_note_list"
                    }, U && a.a.createElement("li", null, u("purchase.products.plan.desc.common.afterTrialDataDelete")), !U && a.a.createElement("li", null, u("purchase.products.plan.desc.common.fee")), h.e.WORKS === r.productGroupId && a.a.createElement("li", null, u("purchase.products.plan.desc.common.driveIncluded")), x && a.a.createElement(a.a.Fragment, null, a.a.createElement("li", null, a.a.createElement(s.a, {
                        i18nKey: "purchase.products.plan.desc.common.licenseChange",
                        components: [a.a.createElement(i.b, {
                            className: "point_blue",
                            onClick: function() {
                                d.push("/billing/usage-status")
                            }
                        })]
                    })), a.a.createElement("li", null, u("purchase.products.plan.desc.common.nodown"))), h.e.NOTE_AI === r.productGroupId && a.a.createElement("li", null, u("purchase.products.plan.desc.clovanote"))), B && a.a.createElement(a.a.Fragment, null, a.a.createElement("div", {
                        className: "sub_header"
                    }, a.a.createElement("h4", {
                        className: "sub_title"
                    }, u("monthly.table.type.option"))), a.a.createElement("div", {
                        className: "option_product_list"
                    }, Object.keys(k).sort((function(e, t) {
                        var r, n;
                        return (null !== (r = ie.a[e]) && void 0 !== r ? r : -1) - (null !== (n = ie.a[t]) && void 0 !== n ? n : 0)
                    })).map((function(e) {
                        var r = k[e];
                        return e === h.d.DRIVE ? a.a.createElement(qt, {
                            key: e,
                            currentSubscription: t,
                            optionProductDetails: r,
                            onSelect: Q
                        }) : e === h.d.CSTALK_S ? a.a.createElement(Zt, {
                            key: e,
                            currentSubscription: t,
                            optionProductDetails: r,
                            onSelect: Q,
                            canExpand: !0
                        }) : Object(fe.b)(e) ? a.a.createElement(nr, {
                            key: e,
                            currentSubscription: t,
                            optionProductDetails: r,
                            onSelect: Q
                        }) : Object(D.i)(e) ? a.a.createElement(lr, {
                            key: e,
                            currentSubscription: t,
                            optionProductDetails: r,
                            shareStorage: Y,
                            onSelect: Q
                        }) : a.a.createElement(Ft, {
                            key: e,
                            currentSubscription: t,
                            optionProductDetails: r,
                            shareStorage: Y,
                            onSelect: Q
                        })
                    }))), a.a.createElement(ar, {
                        productGroupId: r.productGroupId,
                        optionProducts: w,
                        optionProductOrders: A
                    })))
                },
                Ir = r(176);

            function Er(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, a, o, c, u = [],
                            i = !0,
                            d = !1;
                        try {
                            if (o = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                i = !1
                            } else
                                for (; !(i = (n = o.call(r)).done) && (u.push(n.value), u.length !== t); i = !0);
                        } catch (e) {
                            d = !0, a = e
                        } finally {
                            try {
                                if (!i && null != r.return && (c = r.return(), Object(c) !== c)) return
                            } finally {
                                if (d) throw a
                            }
                        }
                        return u
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return vr(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? vr(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function vr(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var yr, hr = function(e, t, r, n) {
                    return new(r || (r = Promise))((function(a, o) {
                        function c(e) {
                            try {
                                i(n.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function u(e) {
                            try {
                                i(n.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof r ? t : new r((function(e) {
                                e(t)
                            }))).then(c, u)
                        }
                        i((n = n.apply(e, t || [])).next())
                    }))
                },
                Or = ue.DateTime.local().setZone("UTC+9"),
                Nr = Or.plus({
                    days: 1
                }).toFormat("yyyy.MM.dd"),
                Ar = function(e) {
                    var t = e.fold,
                        r = e.onToggle,
                        c = e.productGroup,
                        u = Object(l.a)().t,
                        d = Object(St.d)(),
                        p = d.productGroups,
                        m = d.selectedBasicProduct,
                        E = d.setSelectedBasicProduct,
                        v = d.selectedOptionProduct,
                        y = d.setSelectedOptionProduct,
                        O = d.planPeriod,
                        N = d.subscriptions,
                        A = d.optionProducts,
                        _ = d.products,
                        T = d.optionProductDetails,
                        g = d.memberCount,
                        C = d.licenseCount,
                        R = d.setReservationType,
                        j = d.setApplyDate,
                        G = d.moveStep,
                        L = Object(o.h)(),
                        w = _.find((function(e) {
                            return N.find((function(t) {
                                var r = t.productId,
                                    n = t.status;
                                return Object(D.a)(r) === c.productGroupId && r === e.productId && [b.f.ACTIVE, b.f.SUSPENDED_TRIALEND].includes(n)
                            }))
                        })),
                        k = "TRIAL" === (null == w ? void 0 : w.productType),
                        M = p.some((function(e) {
                            var t = e.productGroupId,
                                r = e.productStatus;
                            return c.productGroupId === t && "BEFORE" === r
                        })),
                        x = !!m && !Object(D.f)(null == w ? void 0 : w.productId) && !Object(D.k)(null == w ? void 0 : w.productId) && _.some((function(e) {
                            var t = e.productGroupId,
                                r = e.productGrade;
                            return t === c.productGroupId && w && r > w.productGrade
                        })),
                        V = b.e.ANNUAL_LICENSE === O && [h.f.WORKS_STANDARD, h.f.WORKS_ADVANCED].includes(null == m ? void 0 : m.productId),
                        U = A.some((function(e) {
                            var t = e.subOptionId,
                                r = e.status;
                            return t === h.g.DRIVE && "ACTIVE" === r
                        })),
                        F = A.some((function(e) {
                            var t = e.subOptionId,
                                r = e.status;
                            return [h.g.DRIVE_PLUS_STANDARD, h.g.DRIVE_PLUS_ADVANCED].includes(t) && "ACTIVE" === r
                        })),
                        K = Object(n.useMemo)((function() {
                            var e;
                            return m && (null === (e = _.find((function(e) {
                                var t;
                                return e.productId === (null !== (t = Object(pt.b)(m.productId)) && void 0 !== t ? t : m.productId)
                            }))) || void 0 === e ? void 0 : e.priceInfo[[b.e.MONTHLY, b.e.MONTHLY_LICENSE].includes(O) ? "monthlyPrice" : "yearlyPrice"]) || 0
                        }), [O, _, m]),
                        B = Object(n.useMemo)((function() {
                            return v && v.reduce((function(e, t) {
                                var r = T.find((function(e) {
                                        return e.optionProductId === t.optionProductId && e.subOptionId === t.subOptionId
                                    })),
                                    n = (null == r ? void 0 : r.priceInfo[[b.e.ANNUAL, b.e.ANNUAL_LICENSE].includes(O) ? "yearlyPrice" : "monthlyPrice"]) || 0;
                                return e + (Object(D.i)(t.optionProductId) ? 0 : t.itemCount ? Number(t.itemCount) * n : n)
                            }), 0) || 0
                        }), [T, O, v]),
                        W = Object(n.useMemo)((function() {
                            return v && v.reduce((function(e, t) {
                                var r = T.find((function(e) {
                                    return e.optionProductId === t.optionProductId && e.subOptionId === t.subOptionId
                                }));
                                return e + (Object(D.i)(t.optionProductId) && (null == r ? void 0 : r.priceInfo[[b.e.ANNUAL, b.e.ANNUAL_LICENSE].includes(O) ? "yearlyPrice" : "monthlyPrice"]) || 0)
                            }), 0) || 0
                        }), [T, O, v]),
                        Q = Er(Object(n.useState)(K + B), 2),
                        $ = Q[0],
                        J = Q[1],
                        z = Er(Object(n.useState)(0 === $ || x || V || Object(D.j)(c.productGroupId)), 2),
                        X = z[0],
                        Z = z[1],
                        q = a.a.createRef(),
                        ee = Er(Object(n.useState)(!1), 2),
                        te = ee[0],
                        re = ee[1],
                        ne = N.find((function(e) {
                            var t = e.productId,
                                r = e.status;
                            return Object(D.a)(t) === c.productGroupId && [b.f.ACTIVE, b.f.SUSPENDED_TRIALEND].includes(r)
                        })),
                        ae = Er(Object(n.useState)(C || g), 2),
                        oe = ae[0],
                        de = ae[1],
                        le = Er(Object(n.useState)(Nr), 2),
                        se = le[0],
                        pe = le[1],
                        me = Object(D.f)(null == ne ? void 0 : ne.productId) && Object(D.h)(null == m ? void 0 : m.productId) ? Or.plus({
                            day: 60
                        }).toFormat("yyyy.MM.dd") : Object(D.h)(null == ne ? void 0 : ne.productId) && v.length > 0 && (null == ne ? void 0 : ne.planEndDate) ? ue.DateTime.fromFormat(null == ne ? void 0 : ne.planEndDate, "yyyy-MM-dd").plus({
                            day: 1
                        }).toFormat("yyyy.MM.dd") : (null == ne ? void 0 : ne.planEndDate) ? ue.DateTime.fromFormat(null == ne ? void 0 : ne.planEndDate, "yyyy-MM-dd").plus({
                            day: 30
                        }).toFormat("yyyy.MM.dd") : void 0,
                        be = Er(Object(n.useState)("IMMEDIATELY"), 2),
                        Ie = be[0],
                        Ee = be[1],
                        ve = [b.e.FREE, b.e.TRIAL, b.e.FREE_LICENSE, b.e.TRIAL_LICENSE].includes(null == m ? void 0 : m.planPeriod) || [b.e.TRIAL, b.e.TRIAL_LICENSE].includes(null == ne ? void 0 : ne.plan) && !m && v.length > 0 || m && x || (null == ne ? void 0 : ne.status) === b.f.SUSPENDED_TRIALEND || !m && (!v || 0 === v.length) || v.some((function(e) {
                            return Object(D.i)(e.optionProductId) && T.some((function(t) {
                                return t.optionProductId === e.optionProductId && "USING" === t.productStatus
                            }))
                        })) || A.some((function(e) {
                            var t = e.subOptionId,
                                r = e.status;
                            return h.g.DRIVE === t && "ACTIVE" === r
                        })) && v.some((function(e) {
                            var t = e.subOptionId;
                            return Object(S.d)(t)
                        })),
                        ye = v.every((function(e) {
                            return T.some((function(t) {
                                var r = t.optionProductId,
                                    n = t.productStatus;
                                return r === e.optionProductId && "BEFORE" === n
                            }))
                        }));
                    Object(n.useEffect)((function() {
                        if (!t && q.current) {
                            var e = q.current,
                                r = e.scrollHeight,
                                n = e.clientHeight;
                            re(r > n)
                        }
                    }), [t, q]), Object(n.useEffect)((function() {
                        Ee("IMMEDIATELY")
                    }), [m, v]), Object(n.useEffect)((function() {
                        b.e.ANNUAL_LICENSE === O && m && ([b.e.FREE, b.e.FREE_LICENSE].includes(m.planPeriod) ? de(g) : de(C || g))
                    }), [C, O, m]), Object(n.useEffect)((function() {
                        J(K + B), Z(Object(D.j)(c.productGroupId) || V || K + B === 0)
                    }), [K, V, B, c.productGroupId]);
                    return a.a.createElement("div", {
                        className: "product_apply_panel"
                    }, a.a.createElement("div", {
                        className: "inner_cover"
                    }, a.a.createElement("div", {
                        className: Y()("item_contain", {
                            is_scroll: te
                        }),
                        ref: q
                    }, a.a.createElement("div", {
                        className: "sub_header"
                    }, a.a.createElement("h4", {
                        className: "sub_title"
                    }, a.a.createElement(s.a, {
                        i18nKey: "purchase.products.panel.title",
                        components: [a.a.createElement("em", {
                            className: "cnt"
                        })],
                        values: {
                            n: (m ? 1 : 0) + (null == v ? void 0 : v.length) || 0
                        }
                    }))), a.a.createElement("div", {
                        className: "cart_body"
                    }, a.a.createElement("strong", {
                        className: "category_name"
                    }, u("monthly.table.type.plan")), m ? a.a.createElement(Ke, {
                        key: m.productId,
                        productId: m.productId,
                        name: [b.e.TRIAL, b.e.TRIAL_LICENSE].includes(m.planPeriod) ? a.a.createElement(s.a, {
                            i18nKey: "purchase.products.panel.planTrial",
                            values: {
                                planName: P.b[m.productId]
                            }
                        }) : P.b[m.productId],
                        plan: O || (null == ne ? void 0 : ne.plan),
                        price: K,
                        onRemove: function() {
                            E(null), y((function(e) {
                                return e.filter((function(e) {
                                    return !e.avaiableProductIds.includes(m.productId)
                                }))
                            }))
                        }
                    }) : u("purchase.products.panel.noSelect")), a.a.createElement("div", {
                        className: "cart_body"
                    }, a.a.createElement("strong", {
                        className: "category_name"
                    }, u("monthly.table.type.option")), v && 0 !== v.length ? v.sort((function(e, t) {
                        var r, n;
                        return (null !== (r = ie.a[e.optionProductId]) && void 0 !== r ? r : -1) - (null !== (n = ie.a[t.optionProductId]) && void 0 !== n ? n : 0)
                    })).map((function(e) {
                        var t = e.optionProductId,
                            r = e.subOptionId,
                            n = e.itemCount,
                            o = T.find((function(e) {
                                return e.optionProductId === t && e.subOptionId === r
                            })),
                            c = [h.f.WORKS_ADVANCED_TRIAL, h.f.WORKS_ADVANCED].includes(null == m ? void 0 : m.productId),
                            u = [h.g.DRIVE_PLUS_STANDARD, h.g.DRIVE_PLUS_ADVANCED].includes(r),
                            i = (null == o ? void 0 : o.priceInfo[[b.e.MONTHLY, b.e.MONTHLY_LICENSE].includes(O) ? "monthlyPrice" : "yearlyPrice"]) || 0,
                            d = c && u ? i : void 0,
                            l = c && u ? .8 * i : i,
                            p = [b.e.TRIAL, b.e.TRIAL_LICENSE].includes(null == m ? void 0 : m.planPeriod),
                            f = !Object(D.i)(t) && !Object(fe.b)(t) && !Object(D.d)(t) || h.d.CSTALK_S === t;
                        return a.a.createElement(Ke, {
                            key: r,
                            productId: t,
                            name: !ne && p && f && "BEFORE" === (null == o ? void 0 : o.productStatus) ? a.a.createElement(s.a, {
                                i18nKey: "purchase.products.panel.planTrial",
                                values: {
                                    planName: "".concat(P.a[r], " ").concat(Object(D.i)(t) ? Object(P.f)(r) : "")
                                }
                            }) : "".concat(P.a[r], " ").concat(Object(D.i)(t) ? Object(P.f)(r) : ""),
                            itemCount: n,
                            originalPrice: d,
                            price: l,
                            plan: O || (null == ne ? void 0 : ne.plan),
                            onRemove: function() {
                                y((function(e) {
                                    return e.filter((function(e) {
                                        return e.optionProductId !== t && e.subOptionId !== r
                                    }))
                                }))
                            }
                        })
                    })) : u("purchase.products.panel.noSelect"))), a.a.createElement("div", {
                        className: "price_cover"
                    }, a.a.createElement("div", {
                        className: "sub_header"
                    }, a.a.createElement("h4", {
                        className: "sub_title"
                    }, u("purchase.products.panel.expectedPrice"), a.a.createElement(i.c, {
                        direction: "center_bottom"
                    }, a.a.createElement(i.c.Message, null, a.a.createElement(s.a, {
                        i18nKey: "purchase.products.panel.expectedPrice.tooltip2",
                        components: [a.a.createElement("span", {
                            className: "point_blue"
                        })]
                    }))))), a.a.createElement("dl", {
                        className: "calc_items"
                    }, a.a.createElement("div", {
                        className: "rows"
                    }, a.a.createElement("dt", null, u("purchase.products.panel.memberLicenseNum")), a.a.createElement("dd", {
                        className: "member_count"
                    }, a.a.createElement("input", {
                        type: "text",
                        value: oe,
                        className: "count",
                        onChange: function(e) {
                            de(Number(e.target.value))
                        },
                        maxLength: 7,
                        onKeyPress: function(e) {
                            /[0-9]/.test(e.key) || e.preventDefault()
                        },
                        disabled: X
                    }), a.a.createElement("span", {
                        className: "unit"
                    }, u("purchase.products.panel.numLicenseInput"))))), a.a.createElement("div", {
                        className: "total_price"
                    }, (M || Object(D.k)(null == m ? void 0 : m.productId) || (M || k) && ye) && !Object(D.f)(null == m ? void 0 : m.productId) ? a.a.createElement(a.a.Fragment, null, a.a.createElement("span", {
                        className: "original_price"
                    }, u("purchase.products.panel.unitPriceJP", {
                        price: Object(H.a)($ * (Object(D.e)(c.productGroupId) ? 1 : oe) + W),
                        context: f.a.ENT_LINE_TAIWAN ? "TWD" : void 0
                    })), a.a.createElement("strong", {
                        className: "price"
                    }, u("purchase.products.panel.unitPriceJP", {
                        price: 0,
                        context: f.a.ENT_LINE_TAIWAN ? "TWD" : void 0
                    }))) : a.a.createElement("strong", {
                        className: "price"
                    }, u("purchase.products.panel.unitPriceJP", {
                        price: Object(H.a)($ * (Object(D.e)(c.productGroupId) ? 1 : oe) + W),
                        context: f.a.ENT_LINE_TAIWAN ? "TWD" : void 0
                    })), !f.a.ENT_LINE_TAIWAN && a.a.createElement("span", {
                        className: "sub_note"
                    }, u("purchase.products.panel.price.desc")))), a.a.createElement("div", {
                        className: "submit_cover"
                    }, a.a.createElement("div", {
                        className: "sub_header"
                    }, a.a.createElement("h4", {
                        className: "sub_title"
                    }, u("purchase.products.panel.set.startDate"))), a.a.createElement("div", {
                        className: "start_option"
                    }, a.a.createElement("div", {
                        className: "option_cover"
                    }, a.a.createElement(i.m, {
                        label: u("purchase.products.panel.set.startDate.immed"),
                        checked: "IMMEDIATELY" === Ie,
                        onChange: function() {
                            return Ee("IMMEDIATELY")
                        }
                    }), a.a.createElement("p", {
                        className: "desc"
                    }, u("purchase.products.panel.set.startDate.immed.desc"))), a.a.createElement("div", {
                        className: "option_cover"
                    }, a.a.createElement(i.m, {
                        label: u("purchase.products.panel.set.startDate.reserv"),
                        checked: "RESERVATION" === Ie,
                        onChange: function() {
                            return Ee("RESERVATION")
                        },
                        disabled: ve
                    }), a.a.createElement(Ve.a, {
                        value: se,
                        format: "yyyy.MM.dd",
                        onChange: function(e) {
                            return pe(e)
                        },
                        minValue: Nr,
                        maxValue: me,
                        showTodayButton: !1,
                        disabled: "RESERVATION" !== Ie
                    }))), a.a.createElement("button", {
                        type: "button",
                        className: "btn_next",
                        disabled: !(m || v && (null == v ? void 0 : v.length) > 0),
                        onKeyDown: function(e) {
                            "Enter" === e.key && e.preventDefault()
                        },
                        onClick: function() {
                            return hr(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var t;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (!(Object(D.f)(null == m ? void 0 : m.productId) && g > 30)) {
                                                e.next = 3;
                                                break
                                            }
                                            return e.next = 3, Object(I.a)((function(e, t) {
                                                return {
                                                    title: u("purchase.product.apply.alert.title", {
                                                        productName: "".concat(P.d[c.productGroupId], " ").concat(P.b[null == m ? void 0 : m.productId])
                                                    }),
                                                    description: u("30over.free.block.alert.desc"),
                                                    confirmLabel: u("common.confirm"),
                                                    onConfirm: t
                                                }
                                            }));
                                        case 3:
                                            if (!Object(D.c)(c.productGroupId) || b.e.ANNUAL_LICENSE !== O) {
                                                e.next = 10;
                                                break
                                            }
                                            if (0 !== C) {
                                                e.next = 7;
                                                break
                                            }
                                            return e.next = 7, Object(I.a)((function(e, t) {
                                                return {
                                                    title: u("purchase.products.licenseInputAlert.title"),
                                                    description: u("purchase.products.checkout.licenseInputError.desc2"),
                                                    onConfirm: t
                                                }
                                            }));
                                        case 7:
                                            if (!(C > St.b)) {
                                                e.next = 10;
                                                break
                                            }
                                            return e.next = 10, Object(I.a)((function(e, t) {
                                                return {
                                                    title: u("purchase.products.licenseInputAlert.title"),
                                                    description: u("purchase.products.licenseInputMaxAlert.desc"),
                                                    onConfirm: t
                                                }
                                            }));
                                        case 10:
                                            if (!Object(D.j)(c.productGroupId)) {
                                                e.next = 23;
                                                break
                                            }
                                            return e.next = 13, b.g.getIAMmemberMaxCount();
                                        case 13:
                                            if (t = e.sent, 0 !== C) {
                                                e.next = 17;
                                                break
                                            }
                                            return e.next = 17, Object(I.a)((function(e, t) {
                                                return {
                                                    title: u("purchase.products.licenseInputAlert.title"),
                                                    description: u("purchase.products.checkout.licenseInputError.desc2"),
                                                    onConfirm: t
                                                }
                                            }));
                                        case 17:
                                            if (!(t && m && C > t)) {
                                                e.next = 20;
                                                break
                                            }
                                            return e.next = 20, Object(I.a)((function(e, r) {
                                                return {
                                                    title: u("purchase.products.licenseInputAlert.title"),
                                                    description: a.a.createElement(s.a, {
                                                        i18nKey: "licenseinput.alert.desc.memlicense",
                                                        values: {
                                                            n: Object(H.a)(t)
                                                        }
                                                    }),
                                                    onConfirm: r
                                                }
                                            }));
                                        case 20:
                                            if (!(m && Object(D.f)(m.productId) && C > 30)) {
                                                e.next = 23;
                                                break
                                            }
                                            return e.next = 23, Object(I.a)((function(e, t) {
                                                return {
                                                    title: u("purchase.products.checkout.error", {
                                                        productName: P.d[m.productId]
                                                    }),
                                                    description: u("free.license.max.over.alert.desc"),
                                                    onConfirm: t
                                                }
                                            }));
                                        case 23:
                                            if (!U || F || !(null == m ? void 0 : m.productId) || ![h.f.WORKS_ADVANCED, h.f.WORKS_ADVANCED_TRIAL].includes(null == m ? void 0 : m.productId)) {
                                                e.next = 26;
                                                break
                                            }
                                            return e.next = 26, Object(I.a)((function(e, t) {
                                                return {
                                                    title: u("purchase.products.driveOption.upgrade.alert.title"),
                                                    description: u("purchase.products.driveOption.upgrade.alert.desc"),
                                                    onConfirm: e,
                                                    onCancel: t
                                                }
                                            }));
                                        case 26:
                                            if (!Object(D.h)(null == m ? void 0 : m.productId)) {
                                                e.next = 33;
                                                break
                                            }
                                            return e.next = 29, Ir.c.getPaymentMethod().then((function(e) {
                                                return !ce.a.isEmpty(e)
                                            }));
                                        case 29:
                                            if (e.sent) {
                                                e.next = 33;
                                                break
                                            }
                                            return e.next = 33, Object(I.a)((function(e, t) {
                                                return {
                                                    title: u("purchase.products.paymentCheckAlert.title"),
                                                    description: u("purchase.products.paymentCheckAlert.desc"),
                                                    confirmLabel: u("purchase.products.paymentCheckAlert.btn"),
                                                    onConfirm: function() {
                                                        L.push("/billing/payment-management"), t()
                                                    },
                                                    onCancel: t
                                                }
                                            }));
                                        case 33:
                                            if (R(Ie), j("IMMEDIATELY" === Ie ? Or.toFormat("yyyy.MM.dd") : se), ![h.f.WORKS_ADVANCED, h.f.WORKS_ADVANCED_TRIAL].includes(null == m ? void 0 : m.productId)) {
                                                e.next = 41;
                                                break
                                            }
                                            return e.next = 38, lt.h.checkIsDomainChanging();
                                        case 38:
                                            if (!e.sent) {
                                                e.next = 41;
                                                break
                                            }
                                            return e.abrupt("return", Object(I.a)({
                                                title: u("pay.upgrade.groupname.change.title"),
                                                description: u("pay.upgrade.groupname.change.desc")
                                            }));
                                        case 41:
                                            G(3);
                                        case 42:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        }
                    }, u("common.next")))), a.a.createElement("button", {
                        type: "button",
                        className: "btn_toggle_panel",
                        onClick: r
                    }, a.a.createElement("i", {
                        className: "toolip_msg"
                    }, u(t ? "purchase.products.panel.label" : "purchase.products.panel.label.closed"))))
                },
                _r = function(e) {
                    var t = e.productGroupId,
                        r = e.isPaidConversion,
                        n = e.basicProduct,
                        o = e.currentProduct,
                        c = Object(l.a)().t;
                    if (Object(D.f)(null == n ? void 0 : n.productId)) return null;
                    var u = Object(D.k)(null == n ? void 0 : n.productId) || "TRIAL" === (null == o ? void 0 : o.productType) && !r,
                        i = !u;
                    return a.a.createElement("ul", {
                        className: "lw_note_list"
                    }, u && a.a.createElement("li", null, c("purchase.products.plan.desc.common.afterTrialDataDelete")), i && a.a.createElement("li", null, c("purchase.products.checkout.annualPenalty")), i && h.e.NOTE_AI !== t && a.a.createElement("li", null, c("purchase.products.checkout.payNotice.JP")))
                };

            function Sr(e) {
                return (Sr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function Tr(e) {
                return function(e) {
                    if (Array.isArray(e)) return Cr(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || Pr(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function gr(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, a, o, c, u = [],
                            i = !0,
                            d = !1;
                        try {
                            if (o = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                i = !1
                            } else
                                for (; !(i = (n = o.call(r)).done) && (u.push(n.value), u.length !== t); i = !0);
                        } catch (e) {
                            d = !0, a = e
                        } finally {
                            try {
                                if (!i && null != r.return && (c = r.return(), Object(c) !== c)) return
                            } finally {
                                if (d) throw a
                            }
                        }
                        return u
                    }
                }(e, t) || Pr(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Pr(e, t) {
                if (e) {
                    if ("string" == typeof e) return Cr(e, t);
                    var r = {}.toString.call(e).slice(8, -1);
                    return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? Cr(e, t) : void 0
                }
            }

            function Cr(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }

            function Rr(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Sr(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != Sr(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Sr(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            var jr = function(e, t, r, n) {
                    return new(r || (r = Promise))((function(a, o) {
                        function c(e) {
                            try {
                                i(n.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function u(e) {
                            try {
                                i(n.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof r ? t : new r((function(e) {
                                e(t)
                            }))).then(c, u)
                        }
                        i((n = n.apply(e, t || [])).next())
                    }))
                },
                Dr = (Rr(yr = {}, h.e.WORKS, [{
                    id: b.e.MONTHLY,
                    label: d.a.t("monthly.table.contract.monthly")
                }, {
                    id: b.e.ANNUAL_LICENSE,
                    label: d.a.t("monthly.table.contract.annual")
                }]), Rr(yr, h.e.ROGER, [{
                    id: b.e.MONTHLY_LICENSE,
                    label: d.a.t("monthly.table.contract.monthly")
                }, {
                    id: b.e.ANNUAL_LICENSE,
                    label: d.a.t("monthly.table.contract.annual")
                }]), Rr(yr, h.e.NOTE_AI, [{
                    id: b.e.MONTHLY,
                    label: d.a.t("monthly.table.contract.monthly")
                }, {
                    id: b.e.ANNUAL,
                    label: d.a.t("monthly.table.contract.annual")
                }]), yr),
                Gr = function() {
                    var e, t, r, c, u = Object(l.a)().t,
                        d = Object(o.h)(),
                        p = Object(y.b)(),
                        m = Object(St.d)(),
                        v = m.productGroups,
                        O = m.subscriptions,
                        N = m.subscriptionOrders,
                        _ = m.products,
                        T = m.optionProducts,
                        g = m.optionProductDetails,
                        C = m.selectedBasicProduct,
                        R = m.selectedOptionProduct,
                        G = m.setSelectedOptionProduct,
                        L = m.planPeriod,
                        w = m.setPlanPeriod,
                        k = m.memberCount,
                        M = m.licenseCount,
                        x = m.setLicenseCount,
                        V = m.applyDate,
                        U = m.domainName,
                        F = m.counselorProductInfo,
                        K = m.moveStep,
                        Y = m.reloadData,
                        B = C ? Object(D.a)(C.productId) : null === (e = R[0]) || void 0 === e ? void 0 : e.productGroupId,
                        W = _.find((function(e) {
                            return (null == C ? void 0 : C.productId) === e.productId
                        })),
                        Q = R.filter((function(e) {
                            return e.productGroupId === B
                        })).sort((function(e, t) {
                            var r, n;
                            return (null !== (r = ie.a[e.optionProductId]) && void 0 !== r ? r : -1) - (null !== (n = ie.a[t.optionProductId]) && void 0 !== n ? n : 0)
                        })).reduce((function(e, t) {
                            var r, n = g.find((function(e) {
                                    return e.optionProductId === t.optionProductId && e.subOptionId === t.subOptionId
                                })),
                                a = null === (r = F.find((function(e) {
                                    return e.productType === t.optionProductId
                                }))) || void 0 === r ? void 0 : r.usingCounselorCount;
                            return n && e.push(Object.assign(Object.assign({}, n), {
                                itemCount: t.itemCount,
                                usingCounselorCount: a
                            })), e
                        }), []),
                        $ = {
                            productGroup: B,
                            productName: P.d[B],
                            basicProduct: W,
                            planPeriod: L,
                            optionProduct: Q
                        },
                        J = _.find((function(e) {
                            return O.find((function(t) {
                                var r = t.productId,
                                    n = t.status;
                                return Object(D.a)(r) === B && r === e.productId && [b.f.ACTIVE, b.f.SUSPENDED_TRIALEND].includes(n)
                            }))
                        })),
                        z = J && Object(D.k)(J.productId) && Object(D.k)(null == C ? void 0 : C.productId),
                        X = !!C && J && !Object(D.k)(J.productId) && _.some((function(e) {
                            var t = e.productGroupId,
                                r = e.productGrade;
                            return t === B && r > J.productGrade
                        })),
                        Z = J && !Object(D.h)(J.productId) && Object(D.h)(null == C ? void 0 : C.productId),
                        q = N.some((function(e) {
                            var t = e.productId,
                                r = e.type;
                            return Object(D.a)(t) === B && "ADD_LICENSE" === r
                        })),
                        ee = v.some((function(e) {
                            return e.productGroupId === B && ["USING", "DELETED"].includes(e.productStatus)
                        })),
                        te = v.some((function(e) {
                            return e.productGroupId === B && "USING" !== e.productStatus
                        })),
                        re = ee && (z || X || !C && !!R || Z),
                        ne = te && !re ? 1 + (h.f.AINOTE_FREE === (null == C ? void 0 : C.productId) ? 1 : 0) : 0,
                        ae = gr(Object(n.useState)([]), 2),
                        oe = ae[0],
                        ce = ae[1],
                        de = O.find((function(e) {
                            var t = e.productId,
                                r = e.status;
                            return Object(D.a)(t) === B && [b.f.ACTIVE, b.f.SUSPENDED_TRIALEND].includes(r)
                        })),
                        le = Object(D.j)(B) || b.e.ANNUAL_LICENSE === $.planPeriod && $.basicProduct && !Object(D.f)($.basicProduct.productId) && !Object(D.k)($.basicProduct.productId),
                        se = gr(Object(n.useState)(V), 2),
                        pe = se[0],
                        me = se[1];
                    return a.a.createElement(a.a.Fragment, null, a.a.createElement("div", {
                        className: "mng_payment"
                    }, a.a.createElement("div", {
                        className: "sub_header"
                    }, a.a.createElement("h4", {
                        className: "sub_title"
                    }, u("purchase.products.checkOut"))), a.a.createElement("table", {
                        key: $.productName,
                        width: "100%",
                        cellPadding: "0",
                        cellSpacing: "0",
                        className: "row_type"
                    }, a.a.createElement("tbody", null, U && a.a.createElement("tr", null, a.a.createElement("th", {
                        scope: "row"
                    }, u("purchase.products.checkOut.domainName")), a.a.createElement("td", null, a.a.createElement("div", {
                        className: "text_cover"
                    }, a.a.createElement("strong", null, U)))), a.a.createElement("tr", null, a.a.createElement("th", {
                        scope: "row"
                    }, u("purchase.products.checkout.productName")), a.a.createElement("td", null, a.a.createElement("div", {
                        className: "text_cover"
                    }, a.a.createElement("strong", null, $.productName)))), $.basicProduct && a.a.createElement("tr", null, a.a.createElement("th", {
                        scope: "row"
                    }, u("purchase.products.checkout.planDetail")), a.a.createElement("td", null, a.a.createElement("div", {
                        className: "text_cover",
                        key: $.basicProduct.productId
                    }, a.a.createElement("span", {
                        className: "item_cover"
                    }, a.a.createElement("strong", null, P.b[$.basicProduct.productId] + (Object(D.k)($.basicProduct.productId) ? " ".concat(u("usagestatus.product.trial.jp")) : ""))), !Object(D.f)($.basicProduct.productId) && !Object(D.k)($.basicProduct.productId) && a.a.createElement("span", {
                        className: "item_cover"
                    }, u(Object(D.e)(B) ? "purchase.products.checkout.unitPrice.jp" : Object(D.j)(B) || b.e.ANNUAL_LICENSE === $.planPeriod ? "purchase.products.checkout.unitPrice.license.jp" : "purchase.products.checkout.unitPrice.user.jp", {
                        unitPrice: [b.e.MONTHLY, b.e.MONTHLY_LICENSE].includes($.planPeriod) ? Object(H.a)($.basicProduct.priceInfo.monthlyPrice) : Object(H.a)($.basicProduct.priceInfo.yearlyPrice),
                        context: f.a.ENT_LINE_TAIWAN ? "TWD" : void 0
                    }))), (Object(D.h)($.basicProduct.productId) || le) && a.a.createElement("div", {
                        className: "text_cover"
                    }, Object(D.h)($.basicProduct.productId) && a.a.createElement("div", {
                        className: "item_cover lwds_select_cover"
                    }, a.a.createElement("select", {
                        id: "plan_period_selectBox",
                        className: "lwds_select_source",
                        value: $.planPeriod,
                        onChange: function(e) {
                            if ($.basicProduct) {
                                var t = e.target.value;
                                w(t)
                            }
                        },
                        onClick: function(e) {
                            return e.stopPropagation()
                        },
                        disabled: X && !Z
                    }, Dr[B].map((function(e) {
                        var t = e.id,
                            r = e.label;
                        return a.a.createElement("option", {
                            key: t,
                            value: t
                        }, r)
                    }))), a.a.createElement("label", {
                        htmlFor: "plan_period_selectBox",
                        className: "lwds_select_label"
                    }, null === (t = Dr[B].find((function(e) {
                        return e.id === $.planPeriod
                    }))) || void 0 === t ? void 0 : t.label)), le && a.a.createElement("span", {
                        className: "item_cover"
                    }, u("pay.upgrade.freetopaid.purchaseconfirm.license"), " ", a.a.createElement("input", {
                        type: "number",
                        className: "lwds_input",
                        value: M,
                        style: {
                            width: "100px"
                        },
                        onChange: function(e) {
                            var t = e.target.value || 0;
                            isFinite(t) && ("0" === (t = t.toString()) || t.includes(".") || (t = t.replace(/^0+/, "")), x(Number(t)))
                        },
                        onBlur: function(e) {
                            "0" === e.target.value && x(1)
                        },
                        disabled: X && !Z
                    }), " ", a.a.createElement("span", {
                        className: "text_weak"
                    }, "(", u("pay.upgrade.freetopaid.purchaseconfirm.license_currentmember"), " ", u("pay.upgrade.freetopaid.purchaseconfirm.license_membercount", {
                        0: k
                    }), ")"))))), $.optionProduct.length > 0 && a.a.createElement("tr", null, a.a.createElement("th", {
                        scope: "row"
                    }, u("purchase.products.checkout.optionDetail")), a.a.createElement("td", null, $.optionProduct.map((function(e) {
                        var t, r, n, o = $.basicProduct && Object(D.k)($.basicProduct.productId) || "TRIAL" === (null == J ? void 0 : J.productType) && !Z,
                            c = null !== (r = null === (t = Q.find((function(t) {
                                return t.optionProductId === e.optionProductId
                            }))) || void 0 === t ? void 0 : t.usingCounselorCount) && void 0 !== r ? r : 0;
                        return a.a.createElement("div", {
                            className: "text_cover",
                            key: e.subOptionId
                        }, a.a.createElement("span", {
                            className: "item_cover"
                        }, "".concat(P.a[null == e ? void 0 : e.subOptionId]).concat(Object(D.i)(null == e ? void 0 : e.optionProductId) ? " ".concat(Object(P.f)(null == e ? void 0 : e.subOptionId)) : o ? " ".concat(u("usagestatus.product.trial.jp")).concat(Object(D.d)(null == e ? void 0 : e.optionProductId) ? " ".concat(u("ainote.option.count.variable", {
                            n: null == e ? void 0 : e.itemCount
                        })) : "") : ""), !Object(D.d)(null == e ? void 0 : e.optionProductId) && e.itemCount && ", ".concat(u("ainote.option.count.variable", {
                            n: Object(H.a)(e.itemCount)
                        }))), !o && a.a.createElement("span", {
                            className: "item_cover"
                        }, u(Object(D.i)(e.optionProductId) || Object(fe.b)(e.optionProductId) || Object(D.d)(e.optionProductId) ? "purchase.products.checkout.unitPrice.jp" : Object(D.j)(B) || b.e.ANNUAL_LICENSE === L ? "purchase.products.checkout.unitPrice.license.jp" : "purchase.products.checkout.unitPrice.user.jp", {
                            unitPrice: [b.e.MONTHLY, b.e.MONTHLY_LICENSE].includes($.planPeriod) ? Object(H.a)(e.priceInfo.monthlyPrice) : Object(H.a)(e.priceInfo.yearlyPrice),
                            context: f.a.ENT_LINE_TAIWAN ? "TWD" : void 0
                        })), Object(D.d)(null == e ? void 0 : e.optionProductId) && !Object(D.k)(null === (n = $.basicProduct) || void 0 === n ? void 0 : n.productId) && a.a.createElement("span", {
                            className: "item_cover"
                        }, u("cxtalk.purchase.channel.count"), a.a.createElement("input", {
                            type: "text",
                            className: "lwds_input",
                            style: {
                                width: "80px"
                            },
                            value: e.itemCount,
                            onChange: function(t) {
                                return function(e, t) {
                                    var r = e.target.value;
                                    /^\d*$/.test(r) && (r.startsWith("0") && "0" !== r || r.length > 3 || "" !== r && Number(r) > 999 || G((function(r) {
                                        var n = Tr(r),
                                            a = n.findIndex((function(e) {
                                                return e.subOptionId === t.subOptionId
                                            }));
                                        return n[a] = Object.assign(Object.assign({}, n[a]), {
                                            itemCount: e.target.value
                                        }), n
                                    })))
                                }(t, e)
                            },
                            max: 999,
                            maxLength: 3,
                            placeholder: "0"
                        }), a.a.createElement("span", {
                            className: "text_weak"
                        }, u("cxtalk.purchase.currentchannel.count", {
                            n: c
                        }))))
                    })))), (te || re) && a.a.createElement("tr", null, a.a.createElement("th", {
                        scope: "row"
                    }, u("purchase.products.checkout.clauseAgree")), a.a.createElement("td", null, a.a.createElement("div", {
                        className: "text_cover"
                    }, a.a.createElement(i.e, {
                        label: a.a.createElement(s.a, {
                            i18nKey: "purchase.products.checkout.clauseAgree.plan.jp",
                            components: [a.a.createElement(i.b, {
                                onClick: function(e) {
                                    e.preventDefault(), p.open(Object(st.g)($.productGroup))
                                }
                            })],
                            values: {
                                productName: $.productName
                            }
                        }),
                        checked: oe.includes($.productName) || re,
                        disabled: re,
                        onChange: function(e) {
                            e.target.checked ? oe.includes($.productName) || ce((function(e) {
                                return e.concat($.productName)
                            })) : ce((function(e) {
                                return e.filter((function(e) {
                                    return e !== $.productName
                                }))
                            }))
                        }
                    }), h.f.AINOTE_FREE === (null == C ? void 0 : C.productId) && a.a.createElement("p", {
                        className: "lwds_checkbox_cover indent",
                        onClick: Object(A.a)((function() {
                            oe.includes("aiNoteAddTerm") ? ce((function(e) {
                                return e.filter((function(e) {
                                    return "aiNoteAddTerm" !== e
                                }))
                            })) : ce((function(e) {
                                return e.concat("aiNoteAddTerm")
                            }))
                        }))
                    }, a.a.createElement("input", {
                        type: "checkbox",
                        className: "lwds_checkbox",
                        id: "aiNoteAddTerm",
                        checked: oe.includes("aiNoteAddTerm"),
                        onClick: function(e) {
                            return e.preventDefault()
                        }
                    }), a.a.createElement("label", {
                        htmlFor: "aiNoteAddTerm"
                    }, a.a.createElement(s.a, {
                        i18nKey: "purchase.products.checkout.clauseAgree.option",
                        components: [a.a.createElement(i.b, {
                            onClick: Object(A.a)((function() {
                                p.open("".concat(E.a.GUIDE_DOCS_URL, "/adm-prc-anaudio"))
                            }))
                        })],
                        values: {
                            additionalAgree: u("gsaas.jp.platform.ainoteclause.free")
                        }
                    })))))))), a.a.createElement(_r, {
                        productGroupId: B,
                        isPaidConversion: !!Z,
                        basicProduct: $.basicProduct,
                        currentProduct: J
                    }), a.a.createElement("div", {
                        className: "sub_header"
                    }, a.a.createElement("h4", {
                        className: "sub_title"
                    }, u("purchase.product.checkout.applyDate.title"))), a.a.createElement("table", {
                        width: "100%",
                        cellPadding: "0",
                        cellSpacing: "0",
                        className: "row_type"
                    }, a.a.createElement("tbody", null, a.a.createElement("tr", null, a.a.createElement("th", {
                        scope: "row"
                    }, u("purchase.product.checkout.applyDate")), a.a.createElement("td", null, a.a.createElement(Ve.a, {
                        value: pe,
                        format: "yyyy.MM.dd",
                        onChange: function(e) {
                            return me(e)
                        },
                        minValue: Or.toFormat("yyyy.MM.dd"),
                        maxValue: function() {
                            if (de) {
                                if ([b.e.FREE, b.e.FREE_LICENSE].includes(de.plan) && $.basicProduct && [b.e.MONTHLY, b.e.ANNUAL, b.e.MONTHLY_LICENSE, b.e.ANNUAL_LICENSE].includes($.planPeriod)) return Or.plus({
                                    day: 60
                                }).toFormat("yyyy.MM.dd");
                                if ([b.e.TRIAL, b.e.TRIAL_LICENSE].includes(de.plan) && $.basicProduct && [b.e.MONTHLY, b.e.ANNUAL, b.e.MONTHLY_LICENSE, b.e.ANNUAL_LICENSE].includes($.planPeriod)) return ue.DateTime.fromFormat(null == de ? void 0 : de.planEndDate, "yyyy-MM-dd").plus({
                                    day: 30
                                }).toFormat("yyyy.MM.dd");
                                if (!C && R.length > 0 && ![b.e.FREE, b.e.TRIAL, b.e.FREE_LICENSE, b.e.TRIAL_LICENSE].includes(L)) return ue.DateTime.fromFormat(null == de ? void 0 : de.planEndDate, "yyyy-MM-dd").plus({
                                    day: 1
                                }).toFormat("yyyy.MM.dd");
                                if (!C && R.length > 0 && [b.e.TRIAL, b.e.TRIAL_LICENSE].includes(L)) return ue.DateTime.fromFormat(null == de ? void 0 : de.planEndDate, "yyyy-MM-dd").plus({
                                    day: 1
                                }).toFormat("yyyy.MM.dd")
                            } else if ($.basicProduct && [b.e.MONTHLY, b.e.ANNUAL, b.e.MONTHLY_LICENSE, b.e.ANNUAL_LICENSE].includes($.planPeriod)) return Or.plus({
                                day: 31
                            }).toFormat("yyyy.MM.dd")
                        }(),
                        showTodayButton: !1,
                        disabled: Object(D.f)(null === (r = $.basicProduct) || void 0 === r ? void 0 : r.productId) || Object(D.k)(null === (c = $.basicProduct) || void 0 === c ? void 0 : c.productId) || [b.e.TRIAL, b.e.TRIAL_LICENSE].includes(null == de ? void 0 : de.plan) && !$.basicProduct && $.optionProduct.length > 0 || X && !Z || (null == de ? void 0 : de.status) === b.f.SUSPENDED_TRIALEND
                    }))))), a.a.createElement("ul", {
                        className: "lw_note_list"
                    }, a.a.createElement("li", null, u("purchase.products.checkout.reservApply")))), a.a.createElement("div", {
                        className: "task_area"
                    }, a.a.createElement(i.d, {
                        label: u("common.prev"),
                        size: "large",
                        onClick: function() {
                            return d.go(-1)
                        }
                    }), a.a.createElement(i.d, {
                        label: u("purchase.products.checkout.applyBtn"),
                        size: "large",
                        type: "contained",
                        onClick: function() {
                            return jr(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var t, r, n, o, c, i, d, l, p, m, f, E, v, y, N, A, g, G, w, x, V, U, F, W, J, z, X;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (n = 0 === Math.ceil(ue.DateTime.fromFormat(pe, "yyyy.MM.dd").diffNow().as("days")), !Object(D.c)(B) || b.e.ANNUAL_LICENSE !== L) {
                                                e.next = 12;
                                                break
                                            }
                                            if (!(n && (M > St.b || M < k) && le)) {
                                                e.next = 5;
                                                break
                                            }
                                            return e.next = 5, Object(I.a)((function(e, t) {
                                                var r;
                                                return {
                                                    title: u("purchase.products.licenseInputAlert.title"),
                                                    description: u("purchase.products.checkout.licenseInputError.desc", {
                                                        productName: P.b[null === (r = $.basicProduct) || void 0 === r ? void 0 : r.productId]
                                                    }),
                                                    onConfirm: t
                                                }
                                            }));
                                        case 5:
                                            if (n || !le) {
                                                e.next = 12;
                                                break
                                            }
                                            if (0 !== M) {
                                                e.next = 9;
                                                break
                                            }
                                            return e.next = 9, Object(I.a)((function(e, t) {
                                                return {
                                                    title: u("purchase.products.licenseInputAlert.title"),
                                                    description: u("purchase.products.checkout.licenseInputError.desc2"),
                                                    onConfirm: t
                                                }
                                            }));
                                        case 9:
                                            if (!(M > St.b)) {
                                                e.next = 12;
                                                break
                                            }
                                            return e.next = 12, Object(I.a)((function(e, t) {
                                                var r;
                                                return {
                                                    title: u("purchase.products.licenseInputAlert.title"),
                                                    description: u("purchase.products.checkout.licenseInputError.desc", {
                                                        productName: P.b[null === (r = $.basicProduct) || void 0 === r ? void 0 : r.productId]
                                                    }),
                                                    onConfirm: t
                                                }
                                            }));
                                        case 12:
                                            if (!Object(D.j)(B)) {
                                                e.next = 36;
                                                break
                                            }
                                            return e.next = 15, b.g.getIAMmemberMaxCount();
                                        case 15:
                                            if (o = e.sent, !de) {
                                                e.next = 22;
                                                break
                                            }
                                            return e.next = 19, lt.h.getLicenseUserCount(de.productId);
                                        case 19:
                                            e.t0 = e.sent.totalCount, e.next = 23;
                                            break;
                                        case 22:
                                            e.t0 = 0;
                                        case 23:
                                            if (c = e.t0, 0 !== M || !le) {
                                                e.next = 27;
                                                break
                                            }
                                            return e.next = 27, Object(I.a)((function(e, t) {
                                                return {
                                                    title: u("purchase.products.licenseInputAlert.title"),
                                                    description: u("purchase.products.checkout.licenseInputError.desc2"),
                                                    onConfirm: t
                                                }
                                            }));
                                        case 27:
                                            if (!(o && C && M > o && n && le)) {
                                                e.next = 30;
                                                break
                                            }
                                            return e.next = 30, Object(I.a)((function(e, t) {
                                                return {
                                                    title: u("purchase.products.licenseInputAlert.title"),
                                                    description: a.a.createElement(s.a, {
                                                        i18nKey: "licenseinput.alert.desc.memlicense",
                                                        values: {
                                                            n: Object(H.a)(o)
                                                        }
                                                    }),
                                                    onConfirm: t
                                                }
                                            }));
                                        case 30:
                                            if (!(M < c && n && le)) {
                                                e.next = 33;
                                                break
                                            }
                                            return e.next = 33, Object(I.a)((function(e, t) {
                                                return {
                                                    title: u("purchase.products.licenseInputAlert.title"),
                                                    description: a.a.createElement(s.a, {
                                                        i18nKey: "purchase.products.checkout.licenseInputError.desc4",
                                                        values: {
                                                            n: Object(H.a)(c)
                                                        }
                                                    }),
                                                    onConfirm: t
                                                }
                                            }));
                                        case 33:
                                            if (!(C && Object(D.f)(C.productId) && M > 30 && le)) {
                                                e.next = 36;
                                                break
                                            }
                                            return e.next = 36, Object(I.a)((function(e, t) {
                                                return {
                                                    title: u("purchase.products.checkout.error", {
                                                        productName: P.d[C.productId]
                                                    }),
                                                    description: u("free.license.max.over.alert.desc"),
                                                    onConfirm: t
                                                }
                                            }));
                                        case 36:
                                            if (!(R.length > 0 && (Object(D.j)(B) || Object(D.c)(B) && b.e.ANNUAL_LICENSE === L || Object(D.e)(B)))) {
                                                e.next = 46;
                                                break
                                            }
                                            if (!(i = null === (t = O.find((function(e) {
                                                    return Object(D.a)(e.productId) === R[0].productGroupId
                                                }))) || void 0 === t ? void 0 : t.subscriptionId)) {
                                                e.next = 46;
                                                break
                                            }
                                            return d = ue.DateTime.fromFormat(pe, "yyyy.MM.dd"), e.next = 42, b.g.getOptionProducts(i, ["DELETED"]);
                                        case 42:
                                            if (!e.sent.some((function(e) {
                                                    var t = e.optionProductId,
                                                        r = e.plan,
                                                        n = e.deleteDate,
                                                        a = e.planStartDate;
                                                    if (!n || !a || !r) return !1;
                                                    var o = ue.DateTime.fromFormat(n, "yyyy-MM-dd"),
                                                        c = ue.DateTime.fromFormat(a, "yyyy-MM-dd");
                                                    return R.filter((function(e) {
                                                        var t = e.optionProductId;
                                                        return h.d.TRANSITION_TIME_ADD_TYPE1_ONCE !== t
                                                    })).some((function(e) {
                                                        var r = e.optionProductId;
                                                        return t === r
                                                    })) && [b.e.ANNUAL, b.e.ANNUAL_LICENSE].includes(r) && o.year === d.year && o.month === d.month && (Object(fe.b)(t) || !(c.year === Or.year && c.month === Or.month && c.day === Or.day))
                                                }))) {
                                                e.next = 46;
                                                break
                                            }
                                            return e.next = 46, Object(I.a)((function(e, t) {
                                                return {
                                                    title: u("purchase.products.reApplyBlockAlert.title"),
                                                    description: u("purchase.products.reApplyBlockAlert.desc"),
                                                    onConfirm: t
                                                }
                                            }));
                                        case 46:
                                            if (!Z || !q) {
                                                e.next = 49;
                                                break
                                            }
                                            return e.next = 49, Object(I.a)((function(e, t) {
                                                return {
                                                    title: u("additional.license.scheduled.alert.title"),
                                                    description: u("additional.license.scheduled.alert.desc"),
                                                    onConfirm: t
                                                }
                                            }));
                                        case 49:
                                            if (!(R.length > 0)) {
                                                e.next = 54;
                                                break
                                            }
                                            if (l = R.filter((function(e) {
                                                    var t = e.optionProductId;
                                                    return Object(D.d)(t)
                                                })), p = l.some((function(e) {
                                                    var t, r, a = e.itemCount,
                                                        o = e.optionProductId,
                                                        c = e.subOptionId,
                                                        i = null !== (r = null === (t = Q.find((function(e) {
                                                            return e.optionProductId === o
                                                        }))) || void 0 === t ? void 0 : t.usingCounselorCount) && void 0 !== r ? r : 0;
                                                    return Z && n && a && Number(a) < i ? (Object(I.a)((function(e, t) {
                                                        return {
                                                            title: u("option.count.error.alert", {
                                                                optionProductName: P.a[c]
                                                            }),
                                                            description: u("cxtalk.purchase.currentchannel.count.alert"),
                                                            onConfirm: t
                                                        }
                                                    })), !1) : !a || !(Number(a) > St.a || Number(a) < 1) || (Object(I.a)((function(e, t) {
                                                        return {
                                                            title: u("option.count.error.alert", {
                                                                optionProductName: P.a[c]
                                                            }),
                                                            description: u("cxtalk.purchase.count.alert.desc"),
                                                            onConfirm: t
                                                        }
                                                    })), !1)
                                                })), !(l.length > 0) || p) {
                                                e.next = 54;
                                                break
                                            }
                                            return e.abrupt("return");
                                        case 54:
                                            if (e.prev = 54, j.a.show(), m = [], !n) {
                                                e.next = 70;
                                                break
                                            }
                                            f = null === (r = $.basicProduct) || void 0 === r ? void 0 : r.productType, e.t1 = f, e.next = "TRIAL" === e.t1 ? 62 : "FREE" === e.t1 ? 64 : 66;
                                            break;
                                        case 62:
                                            return C && (E = C.productId, (v = O.find((function(e) {
                                                var t = e.plan,
                                                    r = e.productId,
                                                    n = e.status;
                                                return [b.e.TRIAL, b.e.TRIAL_LICENSE].includes(t) && Object(D.a)(E) === Object(D.a)(r) && [b.f.ACTIVE, b.f.SUSPENDED_TRIALEND].includes(n)
                                            }))) ? m.push((function() {
                                                return b.g.upgradeBasicProduct(v.subscriptionId, C.productId)
                                            })) : m.push((function() {
                                                return jr(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                                    return regeneratorRuntime.wrap((function(e) {
                                                        for (;;) switch (e.prev = e.next) {
                                                            case 0:
                                                                return e.abrupt("return", b.g.applyBasicProduct(C.productId, null, M).then((function(e) {
                                                                    return jr(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                                                        var r, n, a, o;
                                                                        return regeneratorRuntime.wrap((function(t) {
                                                                            for (;;) switch (t.prev = t.next) {
                                                                                case 0:
                                                                                    return r = e.data, n = r.subscriptionId, a = r.productId, o = [], R.forEach((function(e) {
                                                                                        e.productGroupId === Object(D.a)(a) && o.push((function() {
                                                                                            return b.g.applyOptionProduct(n, e.optionProductId, e.subOptionId, null, e.itemCount)
                                                                                        }))
                                                                                    })), t.next = 7, $e.a.serial(o);
                                                                                case 7:
                                                                                case "end":
                                                                                    return t.stop()
                                                                            }
                                                                        }), t)
                                                                    })))
                                                                })));
                                                            case 1:
                                                            case "end":
                                                                return e.stop()
                                                        }
                                                    }), e)
                                                })))
                                            }))), e.abrupt("break", 68);
                                        case 64:
                                            return m.push((function() {
                                                return b.g.applyBasicProduct(null == C ? void 0 : C.productId, null, M)
                                            })), e.abrupt("break", 68);
                                        case 66:
                                            C && (y = C.productId, (N = O.find((function(e) {
                                                var t = e.plan,
                                                    r = e.productId,
                                                    n = e.status;
                                                return [b.e.TRIAL, b.e.TRIAL_LICENSE].includes(t) && Object(D.a)(y) === Object(D.a)(r) && [b.f.ACTIVE, b.f.SUSPENDED_TRIALEND].includes(n)
                                            }))) ? m.push((function() {
                                                return b.g.paidConversion(N.subscriptionId, y, L, M)
                                            })) : (A = O.find((function(e) {
                                                return Object(D.a)(e.productId) === Object(D.a)(y) && e.status === b.f.ACTIVE
                                            }))) ? (g = A.productId, G = _.find((function(e) {
                                                return e.productId === g
                                            })), (w = _.find((function(e) {
                                                return e.productId === y
                                            }))) && G && (null == w ? void 0 : w.productGrade) > (null == G ? void 0 : G.productGrade) && (Object(D.f)(G.productId) ? m.push((function() {
                                                return b.g.paidConversion(A.subscriptionId, y, L, M)
                                            })) : m.push((function() {
                                                return b.g.upgradeBasicProduct(A.subscriptionId, y)
                                            })))) : m.push((function() {
                                                return jr(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                                    return regeneratorRuntime.wrap((function(e) {
                                                        for (;;) switch (e.prev = e.next) {
                                                            case 0:
                                                                return e.abrupt("return", b.g.applyBasicProduct(y, L, M).then((function(e) {
                                                                    return jr(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                                                        var r, n, a, o;
                                                                        return regeneratorRuntime.wrap((function(t) {
                                                                            for (;;) switch (t.prev = t.next) {
                                                                                case 0:
                                                                                    return r = e.data, n = r.productId, a = r.subscriptionId, o = [], R.forEach((function(e) {
                                                                                        e.productGroupId === Object(D.a)(n) && o.push((function() {
                                                                                            return b.g.applyOptionProduct(a, e.optionProductId, e.subOptionId, null, e.itemCount)
                                                                                        }))
                                                                                    })), t.next = 5, $e.a.serial(o);
                                                                                case 5:
                                                                                case "end":
                                                                                    return t.stop()
                                                                            }
                                                                        }), t)
                                                                    })))
                                                                })));
                                                            case 1:
                                                            case "end":
                                                                return e.stop()
                                                        }
                                                    }), e)
                                                })))
                                            }))), R.forEach((function(e) {
                                                var t = O.find((function(t) {
                                                    return Object(D.a)(t.productId) === e.productGroupId
                                                }));
                                                if (t) {
                                                    var r = T.find((function(t) {
                                                            return t.subOptionId === e.subOptionId && [b.e.TRIAL, b.e.TRIAL_LICENSE].includes(t.plan) && "ACTIVE" === t.status
                                                        })),
                                                        n = T.some((function(t) {
                                                            return t.optionProductId === e.optionProductId && "ACTIVE" === t.status
                                                        }));
                                                    r ? m.push((function() {
                                                        return b.g.paidConversionOptionProduct(t.subscriptionId, e.optionProductId, e.subOptionId, null, e.itemCount)
                                                    })) : (Object(D.i)(e.optionProductId) || Object(S.d)(e.subOptionId)) && n ? m.push((function() {
                                                        return b.g.upgradeOptionProduct(t.subscriptionId, e.optionProductId, e.subOptionId)
                                                    })) : m.push((function() {
                                                        return b.g.applyOptionProduct(t.subscriptionId, e.optionProductId, e.subOptionId, null, e.itemCount)
                                                    }))
                                                }
                                            }));
                                        case 68:
                                            e.next = 72;
                                            break;
                                        case 70:
                                            C && (x = C.productId, (V = O.find((function(e) {
                                                var t = e.plan,
                                                    r = e.productId,
                                                    n = e.status;
                                                return [b.e.TRIAL, b.e.TRIAL_LICENSE].includes(t) && Object(D.a)(x) === Object(D.a)(r) && [b.f.ACTIVE, b.f.SUSPENDED_TRIALEND].includes(n)
                                            }))) ? (m.push((function() {
                                                return b.g.createSubscriptionOrders(V.subscriptionId, "START_PAID_SERVICE", ue.DateTime.fromFormat(pe, "yyyy.MM.dd").toFormat("yyyy-MM-dd"), x, L, M)
                                            })), U = T.filter((function(e) {
                                                var t = e.subscriptionId,
                                                    r = e.plan,
                                                    n = e.status;
                                                return t === V.subscriptionId && [b.e.TRIAL, b.e.TRIAL_LICENSE].includes(r) && "ACTIVE" === n
                                            })), F = U.filter((function(e) {
                                                var t = e.optionProductId;
                                                return !R.some((function(e) {
                                                    return e.optionProductId === t
                                                }))
                                            })).map((function(e) {
                                                var t = e.optionProductId,
                                                    r = e.subOptionId;
                                                return function() {
                                                    return b.g.createOptionProductOrders(t, r, null, b.c.CANCEL, ue.DateTime.fromFormat(pe, "yyyy.MM.dd").toFormat("yyyy-MM-dd"))
                                                }
                                            })), m.push.apply(m, Tr(F))) : (W = O.find((function(e) {
                                                return Object(D.a)(e.productId) === Object(D.a)(x) && e.status === b.f.ACTIVE
                                            }))) ? (J = W.productId, z = _.find((function(e) {
                                                return e.productId === J
                                            })), (X = _.find((function(e) {
                                                return e.productId === x
                                            }))) && z && (null == X ? void 0 : X.productGrade) > (null == z ? void 0 : z.productGrade) && Object(D.f)(z.productId) && m.push((function() {
                                                return b.g.createSubscriptionOrders(W.subscriptionId, "START_PAID_SERVICE", ue.DateTime.fromFormat(pe, "yyyy.MM.dd").toFormat("yyyy-MM-dd"), x, L, M)
                                            }))) : m.push((function() {
                                                return b.g.createCustomerOrders({
                                                    type: b.a.APPLY,
                                                    applyDate: ue.DateTime.fromFormat(pe, "yyyy.MM.dd").toFormat("yyyy-MM-dd"),
                                                    plan: L,
                                                    productId: x,
                                                    licenseCount: M
                                                })
                                            }))), R.forEach((function(e) {
                                                T.filter((function(t) {
                                                    var r = t.optionProductId,
                                                        n = t.plan,
                                                        a = t.status;
                                                    return r === e.optionProductId && [b.e.TRIAL, b.e.TRIAL_LICENSE].includes(n) && "ACTIVE" === a
                                                })).length > 0 ? m.push((function() {
                                                    return b.g.createOptionProductOrders(e.optionProductId, e.subOptionId, L, b.c.START_PAID_SERVICE, ue.DateTime.fromFormat(pe, "yyyy.MM.dd").toFormat("yyyy-MM-dd"), e.itemCount)
                                                })) : m.push((function() {
                                                    return b.g.createOptionProductOrders(e.optionProductId, e.subOptionId, L, b.c.APPLY, ue.DateTime.fromFormat(pe, "yyyy.MM.dd").toFormat("yyyy-MM-dd"), e.itemCount)
                                                }))
                                            }));
                                        case 72:
                                            return e.next = 74, $e.a.serial(m);
                                        case 74:
                                            return e.next = 76, Object(I.a)((function(e) {
                                                return {
                                                    type: "confirm",
                                                    title: u("purchase.products.apply.alert"),
                                                    onConfirm: e
                                                }
                                            }));
                                        case 76:
                                            return e.next = 78, Y();
                                        case 78:
                                            K(4), e.next = 85;
                                            break;
                                        case 81:
                                            return e.prev = 81, e.t2 = e.catch(54), e.next = 85, Object(I.a)((function(e) {
                                                return {
                                                    title: u("common.exception.tit"),
                                                    description: u("common.exception.desc"),
                                                    onConfirm: e
                                                }
                                            }));
                                        case 85:
                                            return e.prev = 85, j.a.hide(), e.finish(85);
                                        case 88:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e, null, [
                                    [54, 81, 85, 88]
                                ])
                            })))
                        },
                        onKeyPress: function(e) {
                            e.preventDefault()
                        },
                        disabled: oe.length < ne
                    })))
                };

            function Lr(e) {
                return function(e) {
                    if (Array.isArray(e)) return Mr(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || kr(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function wr(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, a, o, c, u = [],
                            i = !0,
                            d = !1;
                        try {
                            if (o = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                i = !1
                            } else
                                for (; !(i = (n = o.call(r)).done) && (u.push(n.value), u.length !== t); i = !0);
                        } catch (e) {
                            d = !0, a = e
                        } finally {
                            try {
                                if (!i && null != r.return && (c = r.return(), Object(c) !== c)) return
                            } finally {
                                if (d) throw a
                            }
                        }
                        return u
                    }
                }(e, t) || kr(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function kr(e, t) {
                if (e) {
                    if ("string" == typeof e) return Mr(e, t);
                    var r = {}.toString.call(e).slice(8, -1);
                    return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? Mr(e, t) : void 0
                }
            }

            function Mr(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var xr = [{
                    step: 1,
                    label: d.a.t("purchase.products.choosePlan")
                }, {
                    step: 2,
                    label: d.a.t("domain_setting_status")
                }, {
                    step: 3,
                    label: d.a.t("purchase.products.checkOut")
                }],
                Vr = function(e) {
                    var t = e.productGroupId,
                        r = Object(l.a)().t,
                        c = Object(v.f)(),
                        u = Object(o.i)().state,
                        i = Object(St.d)(),
                        d = i.step,
                        s = i.selectedBasicProduct,
                        p = i.selectedOptionProduct,
                        m = i.resetSelection,
                        f = i.moveStep,
                        b = i.setDomainName,
                        I = i.setSelectedBasicProduct,
                        E = i.setSelectedOptionProduct,
                        y = i.planPeriod,
                        h = i.setPlanPeriod,
                        N = i.setApplyDate,
                        A = wr(Object(n.useState)(!0), 2),
                        _ = A[0],
                        S = A[1],
                        T = new O.a(t);
                    return Object(n.useEffect)((function() {
                        S(!(s || p && 0 !== p.length))
                    }), [s, p]), Object(n.useEffect)((function() {
                        var e;
                        u.selectedBasicProduct && (b(u.domainName), I(u.selectedBasicProduct), E(u.selectedOptionProduct), N(u.applyDate), h(null !== (e = u.planPeriod) && void 0 !== e ? e : y), 0 !== d && 1 !== d || f(3))
                    }), []), a.a.createElement(v.c, {
                        breadcrumbs: [{
                            label: r("gnb.purchase_billing")
                        }].concat(Lr(d >= 1 ? [{
                            label: r("lnb.purchase.product"),
                            onClick: function() {
                                m(), c.replace("/billing/apply-product")
                            }
                        }] : [])),
                        containerClassName: 1 === d ? Y()("side_panel", {
                            fold: _
                        }) : ""
                    }, a.a.createElement(v.b, {
                        className: "upgrade",
                        title: P.c[t],
                        guide: 0 === d ? "/adm-blupgrade-qm" : void 0
                    }, a.a.createElement("div", {
                        className: "contents_body"
                    }, (1 === d || 2 === d || 3 === d) && a.a.createElement(Mt, {
                        navigator: xr
                    }), 1 === d && a.a.createElement(br, {
                        productGroup: T
                    }), 2 === d && null, 3 === d && a.a.createElement(Gr, null), 4 === d && a.a.createElement(kt, null))), 1 === d && a.a.createElement(Ar, {
                        fold: _,
                        onToggle: function() {
                            S((function(e) {
                                return !e
                            }))
                        },
                        productGroup: T
                    }))
                },
                Ur = function() {
                    var e = Object(o.h)(),
                        t = Object(o.i)().state,
                        r = null == t ? void 0 : t.productGroupId;
                    return r || "/billing/apply-product" === e.location.pathname || e.replace("/billing/apply-product"), r ? a.a.createElement(Vr, {
                        productGroupId: r
                    }) : a.a.createElement(Rt, null)
                },
                Fr = function() {
                    return a.a.createElement(dt.b, null, a.a.createElement(St.c, null, a.a.createElement(Ur, null)))
                },
                Kr = function() {
                    var e = Object(o.h)(),
                        t = Object(o.i)().state,
                        r = Object(n.useContext)(u.a).checkDomainStatus;
                    return Object(n.useEffect)((function() {
                        r()
                    }), []), (null == t ? void 0 : t.productGroupId) || "/billing/apply-product" === e.location.pathname || e.replace("/billing/apply-product"), (null == t ? void 0 : t.productGroupId) ? a.a.createElement(it, {
                        productGroupId: null == t ? void 0 : t.productGroupId
                    }) : a.a.createElement(X, null)
                };
            t.default = function() {
                return "jp" === Object(c.e)().data.region ? Fr() : a.a.createElement(u.b, null, a.a.createElement(g.a, null, a.a.createElement(Kr, null)))
            }
        }
    }
]);
//# sourceMappingURL=1259.07373e43ef42582d3ba9.js.map