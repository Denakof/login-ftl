/**
 * WARNING: Before modifying this file, run the following command:
 * 
 * $ npx keycloakify own --path "login/pages/error/Page.tsx"
 * 
 * This file is provided by @keycloakify/login-ui version 250004.7.0.
 * It was copied into your repository by the postinstall script: `keycloakify sync-extensions`.
 */

/* eslint-disable */

import { assert } from "tsafe/assert";
import { kcSanitize } from "@keycloakify/login-ui/kcSanitize";
import { useKcContext } from "../../KcContext";
import { useI18n } from "../../i18n";
import { Template } from "../../components/Template";

export function Page() {
    const { kcContext } = useKcContext();
    assert(kcContext.pageId === "error.ftl");

    const { msg } = useI18n();

    return (
        <Template displayMessage={false} headerNode={msg("errorTitle")}>
            <div id="kc-error-message">
                <p
                    className="instruction"
                    dangerouslySetInnerHTML={{ __html: kcSanitize(kcContext.message.summary) }}
                />
                {!kcContext.skipLink &&
                    kcContext.client !== undefined &&
                    kcContext.client.baseUrl !== undefined && (
                        <p>
                            <a id="backToApplication" href={kcContext.client.baseUrl}>
                                {msg("backToApplication")}
                            </a>
                        </p>
                    )}
            </div>
        </Template>
    );
}
