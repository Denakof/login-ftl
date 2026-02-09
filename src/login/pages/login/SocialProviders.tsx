/**
 * WARNING: Before modifying this file, run the following command:
 * 
 * $ npx keycloakify own --path "login/pages/login/SocialProviders.tsx"
 * 
 * This file is provided by @keycloakify/login-ui version 250004.7.0.
 * It was copied into your repository by the postinstall script: `keycloakify sync-extensions`.
 */

/* eslint-disable */

import { useKcClsx } from "@keycloakify/login-ui/useKcClsx";
import { kcSanitize } from "@keycloakify/login-ui/kcSanitize";
import { useKcContext } from "../../KcContext";
import { assert } from "tsafe/assert";

/** To use this component make sure that kcContext.social exists */
export function SocialProviders() {
    const { kcContext } = useKcContext();

    assert("social" in kcContext && kcContext.social !== undefined);

    const { kcClsx } = useKcClsx();

    if (kcContext.social.providers === undefined || kcContext.social.providers.length === 0) {
        return null;
    }

    const isSanadProvider = (value: { alias: string; displayName: string }) => {
        return (
            /sanad/i.test(value.alias) ||
            /sanad/i.test(value.displayName) ||
            /سند/.test(value.displayName)
        );
    };

    const providers = kcContext.social.providers.filter(p => !isSanadProvider(p));

    if (providers.length === 0) {
        return null;
    }

    return (
        <>
            {providers.map(p => {
                return (
                    <a
                        key={p.alias}
                        id={`social-${p.alias}`}
                        className={kcClsx("kcFormSocialAccountListButtonClass", "alt-btn")}
                        href={p.loginUrl}
                    >
                        {p.iconClasses && (
                            <i
                                className={kcClsx("kcCommonLogoIdP", p.iconClasses)}
                                aria-hidden="true"
                            ></i>
                        )}
                        <span
                            dangerouslySetInnerHTML={{
                                __html: kcSanitize(p.displayName)
                            }}
                        />
                    </a>
                );
            })}
        </>
    );
}
