(window.webpackJsonp = window.webpackJsonp || []).push([
    [1317], {
        2563: function(e, a, t) {
            "use strict";
            t.r(a);
            var n = t(0),
                c = t.n(n),
                l = t(214),
                s = t(45),
                r = t(139),
                m = t(1692),
                o = t(107),
                i = t(28),
                d = t(6),
                p = t(15),
                u = t(1693),
                b = t(84),
                E = t(37),
                g = d.a.GUIDE_DOCS_URL,
                k = d.a.MAIL_URL,
                w = "".concat(g, "/adm-camp-intro").concat(i.a ? "#w_inlink" : "");
            a.default = function() {
                var e, a = Object(r.a)().t,
                    t = Object(p.e)().data,
                    n = t.domainId,
                    i = t.product,
                    d = t.user.accountId,
                    g = Object(b.b)(),
                    N = (null === (e = Object(p.e)().data["WORKS-serviceAuth"]) || void 0 === e ? void 0 : e.split(",")) || [];
                return c.a.createElement(u.c, null, c.a.createElement("div", {
                    className: "contents campaign"
                }, c.a.createElement("div", {
                    className: "contents_head"
                }, c.a.createElement("ul", {
                    className: "breadcrumbs"
                }, c.a.createElement("li", {
                    className: "item"
                }, c.a.createElement(o.b, {
                    to: "/"
                }, a("common.breadcrumb.start"))), c.a.createElement("li", {
                    className: "item"
                }, c.a.createElement("a", {
                    href: "#",
                    onClick: Object(E.a)()
                }, a("tester.breadcrumb"))))), c.a.createElement("div", {
                    className: "contents_body lw_monitoring"
                }, c.a.createElement("div", {
                    className: "hd_area"
                }, c.a.createElement("h3", {
                    className: "title"
                }, c.a.createElement(m.a, {
                    i18nKey: "tester.page.header",
                    components: [c.a.createElement("span", {
                        key: "0",
                        className: "point"
                    })]
                })), c.a.createElement("p", {
                    className: "desc"
                }, a("tester.page.greeting1"), c.a.createElement("br", null), c.a.createElement(m.a, {
                    i18nKey: "tester.page.greeting2",
                    components: [c.a.createElement("b", {
                        key: "0"
                    })]
                })), c.a.createElement("div", {
                    className: "img"
                }, c.a.createElement("span", {
                    className: "blind"
                })), c.a.createElement("strong", null, c.a.createElement("span", null, a("tester.page.subheader1"))), c.a.createElement("p", {
                    className: "desc"
                }, a("tester.page.desc1")), c.a.createElement("strong", null, c.a.createElement("span", null, a("tester.page.subheader2"))), c.a.createElement("p", {
                    className: "desc"
                }, a("tester.page.desc2")), c.a.createElement(l.d, {
                    label: a("tester.page.btn.submit"),
                    onClick: function() {
                        g.open("".concat("https://lineworks.secure.force.com/MSurvey?id=a0UBB0000013lya2AA", "&talkId=").concat(encodeURIComponent(d), "&domainId=").concat(n), "_blank", "width=768,height=830,resizable=yes,status=no,menubar=no")
                    },
                    type: "contained",
                    className: "submit"
                })), c.a.createElement("ul", {
                    className: "lw_note_list"
                }, c.a.createElement("li", null, c.a.createElement(m.a, {
                    i18nKey: "tester.page.guide1",
                    components: [c.a.createElement(l.b, {
                        key: "0",
                        className: "link point",
                        onClick: function() {
                            return g.open(w)
                        }
                    })]
                })), c.a.createElement("li", null, c.a.createElement(m.a, {
                    i18nKey: "tester.page.guide2",
                    components: [c.a.createElement(l.b, {
                        key: "0",
                        className: "link",
                        onClick: function() {
                            if (!s.isMobile) return !N.includes("mail_web") || i.isFree || i.isLite || i.isStandard ? g.open("mailto:".concat("dl_lwtester_program@worksmobile.com")) : void g.open("".concat(k, "/write/popup?to=").concat(encodeURIComponent("dl_lwtester_program@worksmobile.com")), "mail", "width=1024,height=900,resizable=yes,status=no,menubar=no")
                        }
                    })]
                }))))))
            }
        }
    }
]);
//# sourceMappingURL=1317.d1ef7f37c1dd879b2261.js.map