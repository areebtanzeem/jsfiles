(window.webpackJsonp = window.webpackJsonp || []).push([
    [1306], {
        2658: function(a, e, l) {
            "use strict";
            l.r(e);
            var t = l(0),
                i = l.n(t),
                n = l(214),
                o = l(21),
                d = l.n(o),
                r = l(139),
                u = l(1715),
                s = l(1713),
                m = l(15),
                _ = l(1693),
                c = l(1725),
                v = l(1721),
                g = l(1729),
                b = l(10),
                p = l(6);

            function y(a) {
                return function(a) {
                    if (Array.isArray(a)) return f(a)
                }(a) || function(a) {
                    if ("undefined" != typeof Symbol && null != a[Symbol.iterator] || null != a["@@iterator"]) return Array.from(a)
                }(a) || function(a, e) {
                    if (a) {
                        if ("string" == typeof a) return f(a, e);
                        var l = {}.toString.call(a).slice(8, -1);
                        return "Object" === l && a.constructor && (l = a.constructor.name), "Map" === l || "Set" === l ? Array.from(a) : "Arguments" === l || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(l) ? f(a, e) : void 0
                    }
                }(a) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function f(a, e) {
                (null == e || e > a.length) && (e = a.length);
                for (var l = 0, t = Array(e); l < e; l++) t[l] = a[l];
                return t
            }
            var h = [{
                    value: "company_info",
                    label: b.a.t("audit.log.admin.service.company_info")
                }, {
                    value: "colors",
                    label: b.a.t("audit.log.admin.service.colors")
                }, {
                    value: "custom_mobile",
                    label: b.a.t("audit.log.admin.service.custom_mobile")
                }, {
                    value: "pc_web",
                    label: b.a.t("audit.log.admin.service.pc_web")
                }, {
                    value: "pc_app",
                    label: b.a.t("audit.log.admin.service.pc_app")
                }].concat(y(p.e ? [] : [{
                    value: "customized_url",
                    label: b.a.t("audit.log.admin.service.customized_url")
                }]), [{
                    value: "domain_manage",
                    label: b.a.t("audit.log.admin.service.domain_manage")
                }, {
                    value: "tenant_manage",
                    label: b.a.t("audit.log.admin.service.tenant_manage")
                }, {
                    value: "tenant_sharing_option",
                    label: b.a.t("audit.log.admin.service.tenant_sharing_opn")
                }], y(p.e ? [] : [{
                    value: "withdraw",
                    label: b.a.t("audit.log.admin.service.withdraw")
                }])),
                w = [{
                    value: "member",
                    label: b.a.t("audit.log.admin.service.member")
                }, {
                    value: "member_info",
                    label: b.a.t("audit.log.admin.service.member_info")
                }, {
                    value: "member_bulk",
                    label: b.a.t("audit.log.admin.service.member_bulk")
                }, {
                    value: "member_bulk_update",
                    label: b.a.t("audit.log.admin.service.member_bulk_update")
                }, {
                    value: "member_download",
                    label: b.a.t("audit.log.admin.service.member_download")
                }, {
                    value: "member_field_config",
                    label: b.a.t("audit.log.admin.service.mmbr_field_manage")
                }].concat(y(p.e ? [] : [{
                    value: "member_invitation",
                    label: b.a.t("audit.log.admin.service.member_invitation")
                }, {
                    value: "member_invitation_applicant",
                    label: b.a.t("audit.log.admin.service.member_invitation_applicant")
                }, {
                    value: "member_invitation_approval",
                    label: b.a.t("audit.log.admin.service.member_invitation_approval")
                }]), [{
                    value: "group",
                    label: b.a.t("audit.log.admin.service.group")
                }, {
                    value: "organization_download",
                    label: b.a.t("audit.log.admin.service.organization.download")
                }, {
                    value: "group_bulk",
                    label: b.a.t("audit.log.admin.service.group_bulk")
                }, {
                    value: "group_restore",
                    label: b.a.t("audit.log.admin.service.group_restore")
                }, {
                    value: "dl",
                    label: b.a.t("audit.log.admin.service.dl")
                }, {
                    value: "dl_download",
                    label: b.a.t("audit.log.admin.service.group.download")
                }, {
                    value: "dl_restore",
                    label: b.a.t("audit.log.admin.mmbr.grprestore.service")
                }, {
                    value: "position_level_employment_type",
                    label: b.a.t("audit.log.admin.service.position_level_employment_type")
                }, {
                    value: "profile_status",
                    label: b.a.t("audit.log.admin.service.profile_status")
                }]),
                E = [{
                    value: "home_config",
                    label: b.a.t("audit.log.admin.service.home_config")
                }, {
                    value: "home_layout",
                    label: b.a.t("audit.log.admin.service.home_layout")
                }, {
                    value: "home_board",
                    label: b.a.t("audit.log.admin.service.home_board")
                }, {
                    value: "home_organize",
                    label: b.a.t("audit.log.admin.service.home_organize")
                }].concat(y(p.g ? [{
                    value: "home_service",
                    label: b.a.t("audit.log.admin.service.home_service")
                }] : []), [{
                    value: "home_backup",
                    label: b.a.t("audit.log.admin.service.home_backup")
                }, {
                    value: "message_config",
                    label: b.a.t("audit.log.admin.service.message_config")
                }], y(p.e ? [] : [{
                    value: "works_at_usage",
                    label: b.a.t("audit.log.admin.service.works_at_usage")
                }, {
                    value: "works_at_accounts",
                    label: b.a.t("audit.log.admin.service.works_at_accounts")
                }]), [{
                    value: "mail_config",
                    label: b.a.t("audit.log.admin.service.mail_config")
                }, {
                    value: "mail_signature",
                    label: b.a.t("audit.log.admin.service.mail_signature")
                }, {
                    value: "mail_footer",
                    label: b.a.t("audit.log.admin.service.mail_footer")
                }, {
                    value: "mail_advanced",
                    label: b.a.t("audit.log.admin.service.mail_advanced")
                }, {
                    value: "audit_monitoring_ipfilters_incoming-mail",
                    label: b.a.t("audit.log.admin.service.audit_monitoring_ipfilters_incoming-mail")
                }, {
                    value: "audit_monitoring_ipfilters_incomingBlock-mail",
                    label: b.a.t("audit.log.admin.service.mail_ip_block")
                }, {
                    value: "mail_routing_rgw",
                    label: b.a.t("audit.log.admin.service.mail_routing_rgw")
                }, {
                    value: "mail_routing_sgw",
                    label: b.a.t("audit.log.admin.service.mail_routing_sgw")
                }, {
                    value: "mail_inbound_routing",
                    label: b.a.t("audit.log.admin.service.mail_inbound_routing")
                }, {
                    value: "mail_outbound_routing",
                    label: b.a.t("audit.log.admin.service.mail_outbound_routing")
                }, {
                    value: "mail_route",
                    label: b.a.t("audit.log.admin.service.mail_route")
                }, {
                    value: "mail_dkim",
                    label: b.a.t("audit.log.admin.service.mail_dkim")
                }, {
                    value: "mail_tls",
                    label: b.a.t("audit.log.admin.service.mail_tls")
                }, {
                    value: "calendar_config",
                    label: b.a.t("audit.log.admin.service.calendar_config")
                }, {
                    value: "calendar_share",
                    label: b.a.t("audit.log.admin.service.calendar_share")
                }, {
                    value: "calendar_resource",
                    label: b.a.t("audit.log.admin.service.calendar_resource")
                }, {
                    value: "calendar_company",
                    label: b.a.t("audit.log.admin.service.calendar_company")
                }, {
                    value: "contact_config",
                    label: b.a.t("audit.log.admin.service.contact_config")
                }, {
                    value: "shared_contact",
                    label: b.a.t("audit.log.admin.service.contact_shared_contact")
                }], y(p.e ? [] : [{
                    value: "drive_share",
                    label: b.a.t("audit.log.admin.service.drive_share")
                }, {
                    value: "drive_public_group",
                    label: b.a.t("audit.log.admin.service.drive_public_group")
                }, {
                    value: "drive_personal_folder",
                    label: b.a.t("audit.log.admin.service.drive_personal_folder")
                }, {
                    value: "drive_exceptional_user",
                    label: b.a.t("audit.log.admin.service.drive_personal_folder_exception")
                }, {
                    value: "drive_relocation",
                    label: b.a.t("audit.log.admin.service.drive_relocation")
                }]), y(p.e ? [] : [{
                    value: "clovanote_service_config",
                    label: b.a.t("audit.log.admin.service.clovanote_general")
                }, {
                    value: "clovanote_service_config_note",
                    label: b.a.t("audit.log.admin.service.clovanote_note")
                }, {
                    value: "clovanote_service_config_keyword",
                    label: b.a.t("audit.log.admin.service.clovanote_dictionary")
                }]), [{
                    value: "form_manager_settings",
                    label: b.a.t("audit.log.admin.service.form_manager_settings")
                }, {
                    value: "form_manager_forms",
                    label: b.a.t("audit.log.admin.service.form_manager_forms")
                }, {
                    value: "form_manager_templates",
                    label: b.a.t("audit.log.admin.service.form_manager_templates")
                }, {
                    value: "form_manager_entrust",
                    label: b.a.t("audit.log.admin.service.form_manager_entrust")
                }, {
                    value: "drive_team_group",
                    label: b.a.t("audit.log.admin.service.drive_team_group")
                }, {
                    value: "bot",
                    label: b.a.t("audit.log.admin.service.bot")
                }, {
                    value: "template_manager_settings",
                    label: b.a.t("audit.log.admin.service.template_manager_settings")
                }], y(p.e ? [] : [{
                    value: "voip_config",
                    label: b.a.t("audit.log.admin.service.video_conference")
                }]), y(p.g ? [{
                    value: "assistant",
                    label: b.a.t("assistant.audit.service")
                }, {
                    value: "assistant_excluded_members",
                    label: b.a.t("assistant.exception.audit.service")
                }] : [])),
                k = [{
                    value: "mobile_connection_list",
                    label: b.a.t("audit.log.admin.service.mobile_connection_list")
                }, {
                    value: "security_password",
                    label: b.a.t("audit.log.admin.service.security_password")
                }, {
                    value: "access_policy_network_zone",
                    label: b.a.t("audit.log.admin.service.conditional_access_policy.networkzone")
                }, {
                    value: "access_policy_auth_template",
                    label: b.a.t("audit.log.admin.service.conditional_access_policy.authority")
                }, {
                    value: "access_policy_access_policy",
                    label: b.a.t("audit.log.admin.service.conditional_access_policy.policy")
                }, {
                    value: "mobile_app_security",
                    label: b.a.t("audit.log.admin.service.mobile_app_security")
                }].concat(y(p.e ? [] : [{
                    value: "third_party_mdm",
                    label: b.a.t("audit.log.admin.service.third_party_mdm")
                }]), [{
                    value: "service_acl",
                    label: b.a.t("audit.log.admin.service.service_acl")
                }, {
                    value: "security_block_extension",
                    label: b.a.t("audit.log.admin.service.security_block_extension")
                }, {
                    value: "mail_security",
                    label: b.a.t("audit.log.admin.service.mail_security")
                }, {
                    value: "mail_security_level",
                    label: b.a.t("audit.log.admin.service.mail_security_level")
                }], y(p.e ? [{
                    value: "mail_spam_report",
                    label: b.a.t("audit.log.admin.service.spam_report")
                }] : []), [{
                    value: "security_policy_group",
                    label: b.a.t("audit.log.admin.service.securiy_policy_group")
                }, {
                    value: "manager",
                    label: b.a.t("audit.log.admin.service.manager")
                }, {
                    value: "manager_delegate",
                    label: b.a.t("audit.log.admin.service.manager_delegate")
                }, {
                    value: "service_auth",
                    label: b.a.t("audit.log.admin.service.service_auth")
                }, {
                    value: "contact_access_limit",
                    label: b.a.t("audit.log.admin.service.contact_access_limit")
                }], y(p.e ? [] : [{
                    value: "drive_link_history",
                    label: b.a.t("audit.log.admin.service.drive_link_history")
                }]), y(p.e ? [] : [{
                    value: "clovanote_security_shared_link",
                    label: b.a.t("audit.log.admin.service.security_clovanote")
                }]), [{
                    value: "security_user_device",
                    label: b.a.t("audit.log.admin.service.registereddevice_list")
                }]),
                T = function(a) {
                    return [{
                        value: "stats_account",
                        label: b.a.t("audit.log.admin.service.stats_account")
                    }, {
                        value: "stats_active_user",
                        label: b.a.t("audit.log.admin.service.stats_active_user")
                    }, {
                        value: "install_list",
                        label: b.a.t("audit.log.admin.service.install_list")
                    }, {
                        value: "install_list_pop",
                        label: b.a.t("audit.log.admin.service.install_list_pop")
                    }, {
                        value: "STATS_SHARED_STORAGE",
                        label: b.a.t("audit.log.admin.service.STATS_SHARED_STORAGE")
                    }, {
                        value: "stats_contact_clients_partners",
                        label: b.a.t("audit.log.admin.service.stats_contact_clients_partners")
                    }, {
                        value: "stats_group",
                        label: b.a.t("audit.log.admin.service.stats_group")
                    }, {
                        value: "stats_home",
                        label: b.a.t("audit.log.admin.service.stats_home")
                    }, {
                        value: "stats_message",
                        label: b.a.t("audit.log.admin.service.stats_message")
                    }, {
                        value: "stats_mail",
                        label: b.a.t("audit.log.admin.service.stats_mail")
                    }, {
                        value: "stats_calendar",
                        label: b.a.t("audit.log.admin.service.stats_calendar")
                    }].concat(y(p.e ? [] : [{
                        value: "stats_drive_up_download",
                        label: b.a.t("audit.log.admin.service.stats_drive_up_download")
                    }, {
                        value: "drive_quantity",
                        label: b.a.t("audit.log.admin.service.drive_quantity")
                    }]), y(p.e || a.isOld ? [] : [{
                        value: "drive_personal_folder_usage",
                        label: b.a.t("audit.log.admin.service.drive_personal_folder_stat")
                    }]), [{
                        value: "stats_form",
                        label: b.a.t("audit.log.admin.service.stats_form")
                    }, {
                        value: "stats_task",
                        label: b.a.t("audit.log.admin.service.stats_todo")
                    }], y(p.e ? [] : [{
                        value: "clovanote_statistics",
                        label: b.a.t("audit.log.admin.service.stats_clovanote")
                    }]))
                },
                S = function(a) {
                    return [].concat(y(p.e ? [] : [{
                        value: "audit_2step",
                        label: b.a.t("audit.log.admin.service.audit_2step")
                    }]), [{
                        value: "audit_management_logs_message",
                        label: b.a.t("audit.log.admin.service.audit_management_logs_message")
                    }, {
                        value: "audit_management_logs_message-join-exit",
                        label: b.a.t("audit.log.admin.service.audit_management_logs_message-join-exit")
                    }, {
                        value: "audit_management_logs_received-mail",
                        label: b.a.t("audit.log.admin.service.audit_management_logs_received-mail")
                    }, {
                        value: "audit_management_logs_sent-mail",
                        label: b.a.t("audit.log.admin.service.audit_management_logs_sent-mail")
                    }, {
                        value: "audit_management_logs_deleted-mail",
                        label: b.a.t("audit.log.admin.service.audit_management_logs_deleted-mail")
                    }], y(p.e ? [{
                        value: "audit_management_logs_read-mail",
                        label: b.a.t("audit.log.admin.service.audit_management_logs_Read-mail")
                    }, {
                        value: "audit_management_logs_read-receipt-mail",
                        label: b.a.t("audit.log.admin.service.audit_management_logs_Readreceipt_receipt-mail")
                    }] : []), [{
                        value: "audit_management_logs_calendar",
                        label: b.a.t("audit.log.admin.service.audit_management_logs_calendar")
                    }, {
                        value: "audit_management_logs_home",
                        label: b.a.t("audit.log.admin.service.audit_management_logs_home")
                    }], y(p.e ? [] : [{
                        value: "audit_management_logs_drive",
                        label: b.a.t("audit.log.admin.service.audit_management_logs_drive")
                    }]), [{
                        value: "audit_management_logs_task",
                        label: b.a.t("audit.log.admin.service.audit_management_logs_task")
                    }, {
                        value: "audit_management_logs_form",
                        label: b.a.t("audit.log.admin.service.audit_management_logs_form")
                    }, {
                        value: "audit_management_logs_contact",
                        label: b.a.t("audit.log.admin.service.audit_management_logs_contact")
                    }], y(p.e ? [] : [{
                        value: "audit_management_logs_call",
                        label: b.a.t("audit.log.admin.service.audit_management_logs_call")
                    }]), y(p.e ? [] : [{
                        value: "audit_management_logs_share",
                        label: b.a.t("audit.log.admin.service.audit_management_logs_share")
                    }]), [{
                        value: "audit_management_logs_note",
                        label: b.a.t("audit.log.admin.service.audit_management_logs_note")
                    }, {
                        value: "audit_management_logs_template",
                        label: b.a.t("audit.log.admin.service.audit_management_logs_template")
                    }, {
                        value: "audit_management_logs_file-download",
                        label: b.a.t("audit.log.admin.service.sudit_management_logs_file")
                    }, {
                        value: "audit_management_logs_bot",
                        label: b.a.t("audit.log.admin.service.audit_management_logs_botAPI")
                    }], y("kr" === a ? [{
                        value: "audit_management_logs_mobile-capture",
                        label: b.a.t("audit.log.admin.service.audit_management_logs_mobile.screenshots")
                    }] : []), y(p.g ? [{
                        value: "audit_management_logs_workson-join-left",
                        label: b.a.t("audit.log.admin.service.audit_logs_workson_start_join")
                    }, {
                        value: "audit_management_logs_workson-share",
                        label: b.a.t("audit.log.admin.service.audit_logs_workson_share")
                    }] : []), y(p.e ? [] : [{
                        value: "audit_management_logs_clovanote",
                        label: b.a.t("audit.log.admin.service.audit_clovanote")
                    }]), y("kr" !== a || p.e ? [] : [{
                        value: "audit_management_logs_approval",
                        label: b.a.t("audit.log.admin.service.audit_management_logs_approval")
                    }, {
                        value: "audit_management_logs_payroll",
                        label: b.a.t("audit.log.admin.service.audit_management_logs_payroll")
                    }]), [{
                        value: "audit_management_logs_admin",
                        label: b.a.t("audit.log.admin.service.audit_management_logs_admin")
                    }, {
                        value: "audit_management_logs_auth",
                        label: b.a.t("audit.log.admin.service.audit_management_logs_auth")
                    }, {
                        value: "audit_management_logs_developer",
                        label: b.a.t("audit.log.admin.service.audit_management_logs_developer")
                    }, {
                        value: "audit_management_logs_download",
                        label: b.a.t("audit.log.admin.service.audit_management_logs_download")
                    }])
                },
                N = [].concat(y(p.e ? [] : [{
                    value: "audit_monitoring_rules_drive",
                    label: b.a.t("audit.log.admin.service.audit_monitoring_rules_drive")
                }, {
                    value: "audit_monitoring_logs_drive",
                    label: b.a.t("audit.log.admin.service.audit_monitoring_logs_drive")
                }]), [{
                    value: "audit_monitoring_rules_message",
                    label: b.a.t("audit.log.admin.service.audit_monitoring_rules_message")
                }, {
                    value: "audit_monitoring_logs_message",
                    label: b.a.t("audit.log.admin.service.audit_monitoring_logs_message")
                }, {
                    value: "audit_monitoring_logs_message-contents",
                    label: b.a.t("audit.log.admin.service.monitoring.messagecontent")
                }, {
                    value: "audit_monitoring_rules_incoming-mail",
                    label: b.a.t("audit.log.admin.service.audit_monitoring_rules_incoming-mail")
                }, {
                    value: "audit_monitoring_logs_incoming-mail",
                    label: b.a.t("audit.log.admin.service.audit_monitoring_logs_incoming-mail")
                }, {
                    value: "audit_monitoring_rules_outgoing-mail",
                    label: b.a.t("audit.log.admin.service.audit_monitoring_rules_outgoing-mail")
                }, {
                    value: "audit_monitoring_logs_outgoing-mail",
                    label: b.a.t("audit.log.admin.service.audit_monitoring_logs_outgoing-mail")
                }, {
                    value: "monitoring_white_rule",
                    label: b.a.t("audit.log.admin.service.audit_monitoring_exception")
                }]),
                A = p.e ? [] : [{
                    value: "archive_rule",
                    label: b.a.t("audit.log.admin.service.archive_rule")
                }, {
                    value: "archive_msg_rule",
                    label: b.a.t("audit.log.admin.service.archive_msg_rule")
                }, {
                    value: "archive_issueManagement_issue",
                    label: b.a.t("audit.log.admin.service.archive_issueManagement_issue")
                }, {
                    value: "archive_issueManagement_find",
                    label: b.a.t("audit.log.admin.service.archive_issueManagement_find")
                }, {
                    value: "archive_issueManagement_find_download",
                    label: b.a.t("audit.log.admin.service.archive_issueManagement_find_download")
                }, {
                    value: "archive_download",
                    label: b.a.t("audit.log.admin.service.archive_download")
                }],
                I = p.e ? [] : [{
                    value: "apps",
                    label: b.a.t("audit.log.admin.service.apps")
                }, {
                    value: "app_detail",
                    label: b.a.t("audit.log.admin.service.app_detail")
                }, {
                    value: "app_config",
                    label: b.a.t("audit.log.admin.service.app_config")
                }],
                H = p.g ? [{
                    value: "logo",
                    label: b.a.t("audit.log.admin.service.logo")
                }, {
                    value: "logo_mobile_app_loading",
                    label: b.a.t("audit.log.admin.service.logo_mobile_app_loading")
                }, {
                    value: "custom_menu",
                    label: b.a.t("audit.log.admin.service.custom_menu")
                }, {
                    value: "member_security",
                    label: b.a.t("audit.log.admin.service.member_security")
                }, {
                    value: "position_level",
                    label: b.a.t("audit.log.admin.service.position_level")
                }, {
                    value: "home_exception",
                    label: b.a.t("audit.log.admin.service.home_exception")
                }, {
                    value: "drive_group_folder",
                    label: b.a.t("audit.log.admin.service.drive_group_folder")
                }, {
                    value: "drive_history",
                    label: b.a.t("audit.log.admin.service.drive_history")
                }, {
                    value: "mobile_block",
                    label: b.a.t("audit.log.admin.service.mobile_block")
                }, {
                    value: "employment_type",
                    label: b.a.t("audit.log.admin.service.employment_type")
                }, {
                    value: "level",
                    label: b.a.t("audit.log.admin.service.level")
                }, {
                    value: "position",
                    label: b.a.t("audit.log.admin.service.position")
                }, {
                    value: "member_security_info",
                    label: b.a.t("audit.log.admin.service.member_security_info")
                }] : [];

            function j(a) {
                return function(a) {
                    if (Array.isArray(a)) return D(a)
                }(a) || function(a) {
                    if ("undefined" != typeof Symbol && null != a[Symbol.iterator] || null != a["@@iterator"]) return Array.from(a)
                }(a) || function(a, e) {
                    if (a) {
                        if ("string" == typeof a) return D(a, e);
                        var l = {}.toString.call(a).slice(8, -1);
                        return "Object" === l && a.constructor && (l = a.constructor.name), "Map" === l || "Set" === l ? Array.from(a) : "Arguments" === l || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(l) ? D(a, e) : void 0
                    }
                }(a) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function D(a, e) {
                (null == e || e > a.length) && (e = a.length);
                for (var l = 0, t = Array(e); l < e; l++) t[l] = a[l];
                return t
            }
            var O = function(a) {
                    return Object.assign(Object.assign({}, a), {
                        name: a.name,
                        detail: Object(v.c)(a.eventTargetDetailList)
                    })
                },
                x = function() {
                    var a = Object(r.a)().t,
                        e = Object(m.e)().data,
                        l = e.product,
                        t = e.region,
                        o = Object(v.d)(),
                        u = o.ready,
                        b = o.openDownloadLayer,
                        p = o.data,
                        y = o.error,
                        f = o.handleSubmitSearchForm,
                        D = o.initialQueryParams,
                        O = o.searchDetailOpened,
                        x = o.handleChangeSearchDetailOpened,
                        C = o.handleClickListItemEventTarget,
                        M = o.validateSearchForm,
                        z = o.handleErrorSearchForm,
                        F = o.listRef,
                        R = o.isFreePlan,
                        L = p && 0 === p.logItems.length;
                    return i.a.createElement(_.c, {
                        breadcrumbs: [{
                            label: a("gnb.audit")
                        }]
                    }, i.a.createElement(_.b, {
                        className: "audit fix_layout",
                        title: a("audit.log.admin.contHeader.title"),
                        guide: "/adm-adadm-qm",
                        headless: O,
                        warnningRibbon: a("audit.policy.guidemessage"),
                        task: i.a.createElement("button", {
                            type: "button",
                            className: "lw_btn",
                            onClick: function() {
                                b()
                            },
                            disabled: L || R
                        }, a("audit.btn.downloadLogs"))
                    }, u && i.a.createElement(i.a.Fragment, null, i.a.createElement("div", {
                        className: "tb_wrap"
                    }, i.a.createElement(s.b, {
                        initialValues: D,
                        validate: M,
                        onError: z,
                        onSubmit: f
                    }, i.a.createElement(c.g, {
                        detailOpened: O,
                        onChangeDetailOpened: x
                    }, i.a.createElement(c.g.DetailItem, {
                        label: a("audit.listHeader.svc")
                    }, i.a.createElement(s.a, {
                        type: c.h,
                        name: "service",
                        options: [{
                            value: "",
                            label: a("audit.label.all")
                        }, {
                            value: "dashboard",
                            label: a("audit.log.admin.service.dashboard")
                        }].concat(j(h), j(w), j(E), j(k), j(T(l)), j(S(t)), j(N), j(A), j(I), j(H)),
                        initialValue: ""
                    })), i.a.createElement(c.g.DetailItem, {
                        label: a("audit.listHeader.act")
                    }, i.a.createElement(s.a, {
                        type: c.h,
                        name: "action",
                        options: [{
                            value: "",
                            label: a("audit.label.all")
                        }, {
                            value: "add",
                            label: a("audit.log.admin.actionType.add")
                        }, {
                            value: "view",
                            label: a("audit.log.admin.actionType.view")
                        }, {
                            value: "modify",
                            label: a("audit.log.admin.actionType.modify")
                        }, {
                            value: "delete",
                            label: a("audit.log.admin.actionType.delete")
                        }, {
                            value: "restore",
                            label: a("audit.log.admin.actionType.restore")
                        }, {
                            value: "pause",
                            label: a("audit.log.admin.actionType.pause")
                        }, {
                            value: "download",
                            label: a("audit.log.admin.actionType.download")
                        }, {
                            value: "upload",
                            label: a("audit.log.admin.actionType.upload")
                        }, {
                            value: "sharing",
                            label: a("audit.log.admin.actionType.sharing")
                        }, {
                            value: "withdraw",
                            label: a("audit.log.admin.actionType.withdraw")
                        }, {
                            value: "transfer",
                            label: a("audit.log.admin.actionType.transfer")
                        }],
                        initialValue: ""
                    })), i.a.createElement(c.g.DetailItem, {
                        label: a("audit.listHeader.user")
                    }, i.a.createElement(s.a, {
                        type: c.j,
                        name: "email",
                        initialValue: ""
                    })), i.a.createElement(c.g.DetailItem, {
                        label: a("audit.listHeader.ip")
                    }, i.a.createElement(s.a, {
                        type: c.i,
                        name: "clientip",
                        initialValue: ""
                    })), i.a.createElement(c.g.DetailItem, {
                        label: a("audit.listHeader.svctype")
                    }, i.a.createElement(s.a, {
                        type: c.h,
                        name: "serviceType",
                        options: [{
                            value: "",
                            label: a("audit.label.all")
                        }, {
                            value: "pc",
                            label: "".concat(a("audit.log.admin.serviceType.pc"), "/").concat(a("audit.log.admin.serviceType.mobile"))
                        }, {
                            value: "newPc",
                            label: a("audit.log.admin.serviceType.pc")
                        }, {
                            value: "mobile",
                            label: a("audit.log.admin.serviceType.mobile")
                        }, {
                            value: "api",
                            label: a("audit.log.admin.serviceType.api")
                        }, {
                            value: "SCIM",
                            label: a("audit.log.admin.serviceType.scim")
                        }],
                        initialValue: ""
                    })), i.a.createElement(c.g.DetailItem, {
                        label: a("audit.listHeader.result")
                    }, i.a.createElement(s.a, {
                        type: c.h,
                        name: "result",
                        options: [{
                            value: "",
                            label: a("audit.label.all")
                        }, {
                            value: "SUCCESS",
                            label: a("audit.resultType.SUCCESS")
                        }, {
                            value: "FAIL",
                            label: a("audit.resultType.FAIL")
                        }],
                        initialValue: ""
                    })))), i.a.createElement("div", {
                        className: "lw_table tb_cols_head tb_admin"
                    }, i.a.createElement("div", {
                        className: "lw_tr thead"
                    }, i.a.createElement("div", {
                        className: "lw_th cont"
                    }, a("audit.listHeader.cont")), i.a.createElement("div", {
                        className: "lw_th status"
                    }, a("audit.listHeader.result")), i.a.createElement("div", {
                        className: "lw_th task"
                    }, a("audit.listHeader.act")), i.a.createElement("div", {
                        className: "lw_th user"
                    }, a("audit.listHeader.user")), i.a.createElement("div", {
                        className: "lw_th date"
                    }, a("audit.listHeader.sentDate")), i.a.createElement("div", {
                        className: "lw_th ip"
                    }, a("audit.listHeader.ip")), i.a.createElement("div", {
                        className: "lw_th svctype"
                    }, a("audit.listHeader.svctype")), i.a.createElement("div", {
                        className: "lw_th svc"
                    }, a("audit.listHeader.svc")))), y && i.a.createElement(g.d, null), L && i.a.createElement(g.c, null), p && p.logItems.length > 0 && i.a.createElement("div", {
                        className: "lw_table_scroll",
                        ref: F
                    }, i.a.createElement("div", {
                        className: "lw_table tb_cols tb_admin"
                    }, p.logItems.map((function(e) {
                        return i.a.createElement("div", {
                            className: "lw_tr",
                            key: e.id
                        }, i.a.createElement("div", {
                            className: "lw_td cont"
                        }, e.detail ? i.a.createElement(n.b, {
                            className: "tit",
                            onClick: function() {
                                C(e.id)
                            }
                        }, i.a.createElement("span", null, e.eventTarget)) : i.a.createElement("span", null, e.eventTarget)), i.a.createElement("div", {
                            className: "lw_td status"
                        }, i.a.createElement("strong", {
                            className: d()({
                                fail: "FAIL" === e.resultKey
                            })
                        }, e.result)), i.a.createElement("div", {
                            className: "lw_td task",
                            title: a("audit.listHeader.act")
                        }, e.action), i.a.createElement("div", {
                            className: "lw_td user",
                            title: a("audit.listHeader.user")
                        }, i.a.createElement("div", {
                            className: "box"
                        }, i.a.createElement(g.e, {
                            name: e.name,
                            email: e.email
                        }))), i.a.createElement("div", {
                            className: "lw_td date",
                            title: a("audit.listHeader.sentDate")
                        }, i.a.createElement(g.a, {
                            date: e.date
                        })), i.a.createElement("div", {
                            className: "lw_td ip"
                        }, e.clientip), i.a.createElement("div", {
                            className: "lw_td svctype"
                        }, e.serviceType), i.a.createElement("div", {
                            className: "lw_td svc"
                        }, e.service))
                    }))))), i.a.createElement(v.a, null))))
                };
            e.default = function() {
                return i.a.createElement(u.b, null, i.a.createElement(v.b, {
                    serviceCode: "admin",
                    logToItem: O
                }, i.a.createElement(x, null)))
            }
        }
    }
]);
//# sourceMappingURL=1306.ceaf1fce5b85325bb84c.js.map