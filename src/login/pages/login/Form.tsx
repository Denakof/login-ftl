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
import { useKcClsx } from "@keycloakify/login-ui/useKcClsx";
import { kcSanitize } from "@keycloakify/login-ui/kcSanitize";

export function Form() {
    const { kcContext } = useKcContext();
    assert(kcContext.pageId === "login.ftl");

    const { msg, msgStr, currentLanguage } = useI18n();
    const [isLoginButtonDisabled, setIsLoginButtonDisabled] = useState(false);
    const { kcClsx } = useKcClsx();

    const isArabic = currentLanguage.languageTag.startsWith("ar");
    const usernameLabel = isArabic ? "رقم المقاول" : "Contractor ID";

    return (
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
                                        placeholder={usernameLabel}
                                        autoComplete="username"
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
                    </form>
                )}
            </div>
        </div>
    );
}


