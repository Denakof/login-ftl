/**
 * WARNING: Before modifying this file, run the following command:
 * 
 * $ npx keycloakify own --path "login/pages/login/Form.tsx"
 * 
 * This file is provided by @keycloakify/login-ui version 250004.7.0.
 * It was copied into your repository by the postinstall script: `keycloakify sync-extensions`.
 */

/* eslint-disable */

import { useState } from "react";
import { assert } from "tsafe/assert";
import { PasswordWrapper } from "../../components/PasswordWrapper";
import { useI18n } from "../../i18n";
import { useKcContext } from "../../KcContext";
import { useLoginLocale } from "../../loginLocale";
import { useKcClsx } from "@keycloakify/login-ui/useKcClsx";
import { kcSanitize } from "@keycloakify/login-ui/kcSanitize";
import { useScript } from "./useScript";
import { SocialProviders } from "./SocialProviders";
import { BASE_URL } from "../../../kc.gen";

export function Form() {
    const { kcContext } = useKcContext();
    assert(kcContext.pageId === "login.ftl");

    const { msg, msgStr, currentLanguage } = useI18n();
    const { isRtl } = useLoginLocale(currentLanguage.languageTag);

    const [isLoginButtonDisabled, setIsLoginButtonDisabled] = useState(false);
    const [accountType, setAccountType] = useState<"company" | "individual">("individual");

    const { kcClsx } = useKcClsx();

    const webAuthnButtonId = "authenticateWebAuthnButton";

    useScript({ webAuthnButtonId });

    const usernameLabel =
        accountType === "company"
            ? isRtl
                ? "الرقم الوطني للمنشأة"
                : "National establishment number"
            : isRtl
              ? "الرقم الوطني"
              : "National number";
    const usernamePlaceholder = usernameLabel;
    const companyLabel = isRtl ? "شركة" : "Company";
    const individualLabel = isRtl ? "فردي" : "Individual";
    const orLabel = isRtl ? "- أو -" : "- or -";
    const sanadLabel = isRtl ? "تسجيل الدخول باستخدام سند" : "Sign in with Sanad";

    const sanadProvider =
        kcContext.social?.providers?.find(p => {
            return /sanad/i.test(p.alias) || /sanad/i.test(p.displayName) || /سند/.test(p.displayName);
        }) ?? null;
    const sanadHref = sanadProvider?.loginUrl ?? "#";
    const sanadIsDisabled = sanadProvider === null;

    const showSocialProviders =
        kcContext.realm.password &&
        kcContext.social !== undefined &&
        kcContext.social.providers !== undefined &&
        kcContext.social.providers.length > 0;

    const showSanadButton = true;
    const showAltActions =
        showSanadButton || showSocialProviders || kcContext.enableWebAuthnConditionalUI;

    return (
        <>
            <div id="kc-form">
                <div id="kc-form-wrapper">
                    {kcContext.realm.password && (
                        <form
                            id="kc-form-login"
                            onSubmit={() => {
                                setIsLoginButtonDisabled(true);
                                return true;
                            }}
                            action={kcContext.url.loginAction}
                            method="post"
                        >
                            <div className="account-type" role="radiogroup" aria-label="Account type">
                                <label className="type-option">
                                    <input
                                        name="accountType"
                                        type="radio"
                                        value="company"
                                        checked={accountType === "company"}
                                        onChange={() => setAccountType("company")}
                                    />
                                    <span className="type-content">
                                        <svg
                                            className="type-icon"
                                            viewBox="0 0 24 24"
                                            aria-hidden="true"
                                        >
                                            <rect
                                                x="3"
                                                y="3"
                                                width="8"
                                                height="18"
                                                rx="1"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="1.5"
                                            />
                                            <rect
                                                x="13"
                                                y="7"
                                                width="8"
                                                height="14"
                                                rx="1"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="1.5"
                                            />
                                            <path
                                                d="M6 7h2M6 11h2M6 15h2M16 11h2M16 15h2"
                                                stroke="currentColor"
                                                strokeWidth="1.5"
                                                strokeLinecap="round"
                                            />
                                        </svg>
                                        <span className="type-text">{companyLabel}</span>
                                    </span>
                                </label>
                                <label className="type-option">
                                    <input
                                        name="accountType"
                                        type="radio"
                                        value="individual"
                                        checked={accountType === "individual"}
                                        onChange={() => setAccountType("individual")}
                                    />
                                    <span className="type-content">
                                        <svg
                                            className="type-icon"
                                            viewBox="0 0 24 24"
                                            aria-hidden="true"
                                        >
                                            <circle
                                                cx="12"
                                                cy="8"
                                                r="3"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="1.5"
                                            />
                                            <path
                                                d="M5 21a7 7 0 0 1 14 0"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="1.5"
                                                strokeLinecap="round"
                                            />
                                        </svg>
                                        <span className="type-text">{individualLabel}</span>
                                    </span>
                                </label>
                            </div>

                            {!kcContext.usernameHidden && (
                                <div className="form-field">
                                    <label htmlFor="username">{usernameLabel}</label>
                                    <div className="input-wrap">
                                        <span className="field-icon" aria-hidden="true">
                                            <svg viewBox="0 0 24 24">
                                                <rect
                                                    x="3"
                                                    y="5"
                                                    width="18"
                                                    height="14"
                                                    rx="2"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    strokeWidth="1.5"
                                                />
                                                <path
                                                    d="M7 9h5M7 13h7"
                                                    stroke="currentColor"
                                                    strokeWidth="1.5"
                                                    strokeLinecap="round"
                                                />
                                            </svg>
                                        </span>
                                        <input
                                            tabIndex={2}
                                            id="username"
                                            className={kcClsx("kcInputClass")}
                                            name="username"
                                            defaultValue={kcContext.login.username ?? ""}
                                            type="text"
                                            autoFocus
                                            placeholder={usernamePlaceholder}
                                            autoComplete={
                                                kcContext.enableWebAuthnConditionalUI
                                                    ? "username webauthn"
                                                    : "username"
                                            }
                                            aria-invalid={kcContext.messagesPerField.existsError(
                                                "username",
                                                "password"
                                            )}
                                        />
                                    </div>
                                    {kcContext.messagesPerField.existsError("username", "password") && (
                                        <span
                                            id="input-error"
                                            className="field-error"
                                            aria-live="polite"
                                            dangerouslySetInnerHTML={{
                                                __html: kcSanitize(
                                                    kcContext.messagesPerField.getFirstError(
                                                        "username",
                                                        "password"
                                                    )
                                                )
                                            }}
                                        />
                                    )}
                                </div>
                            )}

                            <div className="form-field">
                                <label htmlFor="password">{msg("password")}</label>
                                <div className="input-wrap">
                                    <span className="field-icon" aria-hidden="true">
                                        <svg viewBox="0 0 24 24">
                                            <rect
                                                x="5"
                                                y="11"
                                                width="14"
                                                height="10"
                                                rx="2"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="1.5"
                                            />
                                            <path
                                                d="M8 11V7a4 4 0 0 1 8 0v4"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="1.5"
                                                strokeLinecap="round"
                                            />
                                        </svg>
                                    </span>
                                    <PasswordWrapper passwordInputId="password">
                                        <input
                                            tabIndex={3}
                                            id="password"
                                            className={kcClsx("kcInputClass")}
                                            name="password"
                                            type="password"
                                            autoComplete="current-password"
                                            placeholder={msgStr("password")}
                                            aria-invalid={kcContext.messagesPerField.existsError(
                                                "username",
                                                "password"
                                            )}
                                        />
                                    </PasswordWrapper>
                                </div>
                                {kcContext.usernameHidden &&
                                    kcContext.messagesPerField.existsError("username", "password") && (
                                        <span
                                            id="input-error"
                                            className="field-error"
                                            aria-live="polite"
                                            dangerouslySetInnerHTML={{
                                                __html: kcSanitize(
                                                    kcContext.messagesPerField.getFirstError(
                                                        "username",
                                                        "password"
                                                    )
                                                )
                                            }}
                                        />
                                    )}
                            </div>

                            <div className="form-meta">
                                {/* {kcContext.realm.rememberMe && !kcContext.usernameHidden && (
                                    <div className="checkbox">
                                        <label>
                                            <input
                                                tabIndex={5}
                                                id="rememberMe"
                                                name="rememberMe"
                                                type="checkbox"
                                                defaultChecked={!!kcContext.login.rememberMe}
                                            />
                                            {msg("rememberMe")}
                                        </label>
                                    </div>
                                )} */}
                                {kcContext.realm.resetPasswordAllowed && (
                                    <div className="form-links">
                                        <a tabIndex={6} href={kcContext.url.loginResetCredentialsUrl}>
                                            {msg("doForgotPassword")}
                                        </a>
                                    </div>
                                )}
                            </div>

                            <div id="kc-form-buttons">
                                <input
                                    type="hidden"
                                    id="id-hidden-input"
                                    name="credentialId"
                                    value={kcContext.auth.selectedCredential}
                                />
                                <button
                                    tabIndex={7}
                                    disabled={isLoginButtonDisabled}
                                    className="primary-btn"
                                    name="login"
                                    id="kc-login"
                                    type="submit"
                                >
                                    {msgStr("doLogIn")}
                                </button>
                            </div>

                            {showAltActions && <div className="divider">{orLabel}</div>}

                            {showAltActions && (
                                <div className="alt-actions">
                                    {showSanadButton && (
                                        <a
                                            href={sanadHref}
                                            className={`alt-btn${sanadIsDisabled ? " is-disabled" : ""}`}
                                            aria-disabled={sanadIsDisabled}
                                            onClick={event => {
                                                if (sanadIsDisabled) {
                                                    event.preventDefault();
                                                }
                                            }}
                                        >
                                            <img
                                                className="alt-icon alt-icon--image"
                                                src={`${BASE_URL}keycloak-theme/login/img/sanad.png`}
                                                alt=""
                                                aria-hidden="true"
                                            />
                                            <span>{sanadLabel}</span>
                                        </a>
                                    )}
                                    {showSocialProviders && <SocialProviders />}
                                    {kcContext.enableWebAuthnConditionalUI && (
                                        <button
                                            id={webAuthnButtonId}
                                            type="button"
                                            className="alt-btn alt-btn--soft"
                                        >
                                            <svg
                                                className="alt-icon"
                                                viewBox="0 0 24 24"
                                                aria-hidden="true"
                                            >
                                                <path
                                                    d="M12 11a3 3 0 1 0-3-3"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    strokeWidth="1.5"
                                                    strokeLinecap="round"
                                                />
                                                <path
                                                    d="M5 21v-4a7 7 0 0 1 14 0v4"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    strokeWidth="1.5"
                                                    strokeLinecap="round"
                                                />
                                                <path
                                                    d="M12 3v2M8 4v3M16 4v3"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    strokeWidth="1.5"
                                                    strokeLinecap="round"
                                                />
                                            </svg>
                                            {msgStr("passkey-doAuthenticate")}
                                        </button>
                                    )}
                                </div>
                            )}
                        </form>
                    )}
                </div>
            </div>

            {kcContext.enableWebAuthnConditionalUI && (
                <>
                    <form id="webauth" action={kcContext.url.loginAction} method="post">
                        <input type="hidden" id="clientDataJSON" name="clientDataJSON" />
                        <input type="hidden" id="authenticatorData" name="authenticatorData" />
                        <input type="hidden" id="signature" name="signature" />
                        <input type="hidden" id="credentialId" name="credentialId" />
                        <input type="hidden" id="userHandle" name="userHandle" />
                        <input type="hidden" id="error" name="error" />
                    </form>
                    {kcContext.authenticators !== undefined &&
                        kcContext.authenticators.authenticators.length !== 0 && (
                            <form id="authn_select" className={kcClsx("kcFormClass")}>
                                {kcContext.authenticators.authenticators.map((authenticator, i) => (
                                    <input
                                        key={i}
                                        type="hidden"
                                        name="authn_use_chk"
                                        readOnly
                                        value={authenticator.credentialId}
                                    />
                                ))}
                            </form>
                        )}
                </>
            )}
        </>
    );
}
