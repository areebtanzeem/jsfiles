(window.webpackJsonp = window.webpackJsonp || []).push([
    [1280], {
        2141: function(n, o, e) {
            "use strict";
            var t = e(0),
                a = e.n(t),
                i = e(1751);
            o.a = function(n) {
                var o = n.isMobilePopup,
                    e = void 0 === o || o,
                    t = n.onClose,
                    l = n.children;
                return a.a.createElement(i.a, {
                    value: {
                        isMobilePopup: e,
                        onClose: t
                    }
                }, l)
            }
        },
        2485: function(n, o, e) {
            "use strict";
            e.r(o), e.d(o, "default", (function() {
                return r
            }));
            var t = e(0),
                a = e.n(t),
                i = e(15),
                l = e(2141),
                c = e(2278);

            function r() {
                var n = Object(i.e)().data.domainId;
                return a.a.createElement(l.a, {
                    onClose: function() {
                        var o, e, t;
                        t = {
                            type: "DOMAIN_ORGUNIT",
                            action: "MODIFY",
                            domain_id: parseInt(n, 10)
                        }, null === (e = null === (o = window.oneapp) || void 0 === o ? void 0 : o.onChangeContactsInfo) || void 0 === e || e.call(o, JSON.stringify(t)), window.location.href = "".concat(window.location.origin, "/assets/self-close.html")
                    }
                }, a.a.createElement(c.default, null))
            }
        }
    }
]);
//# sourceMappingURL=1280.68a6b93bce0e5d28c5c7.js.map