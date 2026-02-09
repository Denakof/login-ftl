/**
 * WARNING: Before modifying this file, run the following command:
 * 
 * $ npx keycloakify own --path "login/components/Template/Template.tsx"
 * 
 * This file is provided by @keycloakify/login-ui version 250004.7.0.
 * It was copied into your repository by the postinstall script: `keycloakify sync-extensions`.
 */

/* eslint-disable */

import type { ReactNode, MouseEvent } from "react";
import { useEffect } from "react";
import { clsx } from "@keycloakify/login-ui/tools/clsx";
import { kcSanitize } from "@keycloakify/login-ui/kcSanitize";
import { useSetClassName } from "@keycloakify/login-ui/tools/useSetClassName";
import { useInitializeTemplate } from "./useInitializeTemplate";
import { useKcClsx } from "@keycloakify/login-ui/useKcClsx";
import { useI18n } from "../../i18n";
import { useKcContext, type KcContext } from "../../KcContext";
import { LoginLocaleProvider, useLoginLocale } from "../../loginLocale";
import { BASE_URL } from "../../../kc.gen";

export function Template(props: {
    displayInfo?: boolean;
    displayMessage?: boolean;
    displayRequiredFields?: boolean;
    headerNode: ReactNode;
    socialProvidersNode?: ReactNode;
    infoNode?: ReactNode;
    documentTitle?: string;
    bodyClassName?: string;
    children: ReactNode;
}) {
    const {
        displayInfo = false,
        displayMessage = true,
        displayRequiredFields = false,
        headerNode,
        socialProvidersNode = null,
        infoNode = null,
        documentTitle,
        bodyClassName,
        children
    } = props;

    const { kcContext } = useKcContext();

    const i18n = useI18n();
    const { msgStr, currentLanguage } = i18n;

    const { kcClsx } = useKcClsx();

    useEffect(() => {
        document.title =
            documentTitle ?? msgStr("loginTitle", kcContext.realm.displayName || kcContext.realm.name);
    }, []);

    useSetClassName({
        qualifiedName: "html",
        className: clsx(kcClsx("kcHtmlClass"), "login-html")
    });

    useSetClassName({
        qualifiedName: "body",
        className: clsx(kcClsx("kcBodyClass"), "login-body", bodyClassName)
    });

    const { isReadyToRender } = useInitializeTemplate();

    if (!isReadyToRender) {
        return null;
    }

    return (
        <LoginLocaleProvider initialLanguageTag={currentLanguage.languageTag}>
            <TemplateContent
                displayInfo={displayInfo}
                displayMessage={displayMessage}
                displayRequiredFields={displayRequiredFields}
                headerNode={headerNode}
                socialProvidersNode={socialProvidersNode}
                infoNode={infoNode}
                children={children}
                kcContext={kcContext}
                kcClsx={kcClsx}
                i18n={i18n}
            />
        </LoginLocaleProvider>
    );
}

type I18n = ReturnType<typeof useI18n>;

function TemplateContent(props: {
    displayInfo: boolean;
    displayMessage: boolean;
    displayRequiredFields: boolean;
    headerNode: ReactNode;
    socialProvidersNode: ReactNode;
    infoNode: ReactNode;
    children: ReactNode;
    kcContext: KcContext;
    kcClsx: ReturnType<typeof useKcClsx>["kcClsx"];
    i18n: I18n;
}) {
    const {
        displayInfo,
        displayMessage,
        displayRequiredFields,
        headerNode,
        socialProvidersNode,
        infoNode,
        children,
        kcContext,
        kcClsx,
        i18n
    } = props;

    const { msg, msgStr, currentLanguage, enabledLanguages } = i18n;

    const { languageTag: selectedLanguageTag, setLanguageTag, isRtl } = useLoginLocale(
        currentLanguage.languageTag
    );

    useEffect(() => {
        document.documentElement.dir = isRtl ? "rtl" : "ltr";
    }, [isRtl]);

    const localeOptions = enabledLanguages.filter(({ languageTag }) => {
        const tag = languageTag.toLowerCase();
        return tag.startsWith("en") || tag.startsWith("ar");
    });

    const activeLanguageTag = localeOptions.some(
        ({ languageTag }) => languageTag === selectedLanguageTag
    )
        ? selectedLanguageTag
        : currentLanguage.languageTag;

    const getRegion = (tag: string) => {
        const parts = tag.split(/[-_]/);
        return parts.length > 1 ? parts[1].toUpperCase() : undefined;
    };

    const resolveLocaleHref = (tag: string, href?: string) => {
        if (href && href !== "#") {
            return href;
        }

        if (typeof window === "undefined") {
            return href ?? "#";
        }

        const url = new URL(window.location.href);
        url.searchParams.set("kc_locale", tag);
        return url.toString();
    };

    const handleLocaleClick = (event: MouseEvent<HTMLAnchorElement>, tag: string, href?: string) => {
        setLanguageTag(tag);

        if (!href || href === "#") {
            event.preventDefault();
        }
    };

    const headerContent = !(
        kcContext.auth !== undefined &&
        kcContext.auth.showUsername &&
        !kcContext.auth.showResetCredentials
    ) ? (
        <h1 id="kc-page-title" className="login-title">
            {headerNode}
        </h1>
    ) : (
        <div id="kc-username" className={kcClsx("kcFormGroupClass")}>
            <label id="kc-attempted-username">{kcContext.auth.attemptedUsername}</label>
            <a
                id="reset-login"
                href={kcContext.url.loginRestartFlowUrl}
                aria-label={msgStr("restartLoginTooltip")}
            >
                <div className="kc-login-tooltip">
                    <i className={kcClsx("kcResetFlowIcon")}></i>
                    <span className="kc-tooltip-text">{msg("restartLoginTooltip")}</span>
                </div>
            </a>
        </div>
    );

    const subtitle =
        kcContext.pageId === "login.ftl"
            ? msg("loginTitleHtml", kcContext.realm.displayNameHtml || kcContext.realm.name)
            : null;

    return (
        <div className={clsx(kcClsx("kcLoginClass"), "login-shell", isRtl && "rtl")}>
            <div className="login-card">
                {localeOptions.length > 1 && (
                    <div className="lang-switch" id="kc-locale">
                        {localeOptions.map(({ languageTag: tag, label, href }) => {
                            const region = getRegion(tag);
                            const isActive = tag === activeLanguageTag;
                            const resolvedHref = resolveLocaleHref(tag, href);

                            return (
                                <a
                                    key={tag}
                                    href={resolvedHref}
                                    className={clsx("lang-button", isActive && "is-active")}
                                    aria-current={isActive ? "true" : undefined}
                                    onClick={event => handleLocaleClick(event, tag, resolvedHref)}
                                >
                                    <span>{label}</span>
                                    {region !== undefined && (
                                        <span className="lang-region">{region}</span>
                                    )}
                                </a>
                            );
                        })}
                    </div>
                )}

                <div className="login-brand">
                    <div className="brand-logo">
                        <img
                            src={`${BASE_URL}keycloak-theme/login/img/jepcoLogo.png`}
                            alt="Jepco"
                        />
                    </div>
                </div>

                <div className="login-headings">
                    {displayRequiredFields && (
                        <div className="required-fields">
                            <span className="required">*</span>
                            <span>{msg("requiredFields")}</span>
                        </div>
                    )}
                    {headerContent}
                    {subtitle !== null && <p className="login-subtitle">{subtitle}</p>}
                </div>

                {/* App-initiated actions should not see warning messages about the need to complete the action during login. */}
                {displayMessage &&
                    kcContext.message !== undefined &&
                    (kcContext.message.type !== "warning" || !kcContext.isAppInitiatedAction) && (
                        <div className="login-alert">
                            <span
                                className={kcClsx("kcAlertTitleClass")}
                                dangerouslySetInnerHTML={{
                                    __html: kcSanitize(kcContext.message.summary)
                                }}
                            />
                        </div>
                    )}

                <div id="kc-content">
                    <div id="kc-content-wrapper">
                        {children}
                        {kcContext.auth !== undefined && kcContext.auth.showTryAnotherWayLink && (
                            <form
                                id="kc-select-try-another-way-form"
                                action={kcContext.url.loginAction}
                                method="post"
                            >
                                <div className={kcClsx("kcFormGroupClass")}>
                                    <input type="hidden" name="tryAnotherWay" value="on" />
                                    <a
                                        href="#"
                                        id="try-another-way"
                                        onClick={event => {
                                            event.preventDefault();
                                            document.forms[
                                                "kc-select-try-another-way-form" as never
                                            ].requestSubmit();

                                            return false;
                                        }}
                                    >
                                        {msg("doTryAnotherWay")}
                                    </a>
                                </div>
                            </form>
                        )}
                        {socialProvidersNode}
                        {displayInfo && (
                            <div id="kc-info" className={kcClsx("kcSignUpClass")}>
                                <div id="kc-info-wrapper" className={kcClsx("kcInfoAreaWrapperClass")}>
                                    {infoNode}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
