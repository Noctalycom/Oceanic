/** @module REST/OAuth */
import OAuthHelper from "../rest/OAuthHelper";
import ExtendedUser from "../structures/ExtendedUser";
import Member from "../structures/Member";
import OAuthApplication from "../structures/OAuthApplication";
import OAuthGuild from "../structures/OAuthGuild";
import type RESTManager from "../rest/RESTManager";
import type Entitlement from "../structures/Entitlement";
import type TestEntitlement from "../structures/TestEntitlement";
import type * as Types from "../types/namespaced";
/** Various methods for interacting with oauth. Located at {@link Client#rest | Client#rest}{@link RESTManager#oauth | .oauth}. */
export default class OAuth {
    private _manager;
    constructor(manager: RESTManager);
    /**
     * Get an access token for the application owner. If the application is owned by a team, this is restricted to `identify` & `applications.commands.update`.
     * @param options The options to for the client credentials grant.
     * @caching This method **does not** cache its result.
     * @see [Client Credentials Grant](https://discord.com/developers/docs/topics/oauth2#client-credentials-grant-client-credentials-token-request-example)
     */
    clientCredentialsGrant(options: Types.OAuth.ClientCredentialsTokenOptions): Promise<Types.OAuth.ClientCredentialsTokenResponse>;
    /**
     * Delete the authenticated user's role connection object for an application. This requires the `role_connections.write` scope.
     * @param applicationID The ID of the application.
     * @caching This method **does not** cache its result.
     * @see [Delete Current User Application Role Connection](https://discord.com/developers/docs/resources/user#delete-current-user-application-role-connection)
     */
    deleteUserRoleConnection(applicationID: string): Promise<void>;
    /**
     * Exchange a code for an access token.
     * @param options The options for exchanging the code.
     * @caching This method **does not** cache its result.
     * @see [Access Token Exchange](https://discord.com/developers/docs/topics/oauth2#authorization-code-grant-access-token-exchange-example)
     */
    exchangeCode(options: Types.OAuth.ExchangeCodeOptions): Promise<Types.OAuth.ExchangeCodeResponse>;
    /**
     * Get the current OAuth2 application's information.
     * @caching This method **does not** cache its result.
     * @see [Get Current Bot Application Information](https://discord.com/developers/docs/topics/oauth2#get-current-bot-application-information)
     */
    getApplication(): Promise<OAuthApplication>;
    /**
     * Get information about the current authorization.
     *
     * Note: OAuth only. Bots cannot use this.
     * @caching This method **does** cache part of its result.
     * @caches {@link Client#users | Client#users}
     * @see [Get Current Authorization Information](https://discord.com/developers/docs/topics/oauth2#get-current-authorization-information)
     */
    getCurrentAuthorizationInformation(): Promise<Types.OAuth.AuthorizationInformation>;
    /**
     * Get the connections of the currently authenticated user.
     *
     * Note: Requires the `connections` scope when using oauth.
     * @caching This method **does not** cache its result.
     * @see [Get Current User Connections](https://discord.com/developers/docs/resources/user#get-current-user-connections)
     */
    getCurrentConnections(): Promise<Array<Types.OAuth.Connection>>;
    /**
     * Get the guild member information about the currently authenticated user.
     *
     * Note: OAuth only. Requires the `guilds.members.read` scope. Bots cannot use this.
     * @param guildID the ID of the guild
     * @caching This method **does not** cache its result.
     * @see [Get Current User Guild Member](https://discord.com/developers/docs/resources/user#get-current-user-guild-member)
     */
    getCurrentGuildMember(guildID: string): Promise<Member>;
    /**
     * Get the currently authenticated user's guilds. Note these are missing several properties gateway guilds have.
     * @param options The options for getting the current user's guilds.
     * @caching This method **does not** cache its result.
     * @see [Get Current User Guilds](https://discord.com/developers/docs/resources/user#get-current-user-guilds)
     */
    getCurrentGuilds(options?: Types.OAuth.GetCurrentGuildsOptions): Promise<Array<OAuthGuild>>;
    /**
     * Get the currently authenticated user's information.
     * @caching This method **does not** cache its result.
     * @see [Get Current User](https://discord.com/developers/docs/resources/user#get-current-user)
     */
    getCurrentUser(): Promise<ExtendedUser>;
    /**
     * Get the currently authenticated user's entitlements for an application.
     * @caching This method **may** cache its result. If an entitlement's application id is the client's application id.
     * @caches {@link ClientApplication#entitlements | ClientApplication#entitlements}
     * @see [List User Application Entitlements (docs.discord.food)](https://docs.discord.food/resources/entitlement#list-user-application-entitlements)
     */
    getEntitlements(applicationID: string): Promise<Array<Entitlement | TestEntitlement>>;
    /**
     * Get a helper instance that can be used with a specific access token.
     * @param accessToken The access token. Must be prefixed with `Bearer `.
     */
    getHelper(accessToken: string): OAuthHelper;
    /**
     * Get the OIDC JWKS keys
     * @see [Get OpenID Connect Keys (docs.discord.food)](https://docs.discord.food/topics/oauth2#get-openid-connect-keys)
     */
    getOIDCKeys(): Promise<Array<Types.OAuth.OIDCKey>>;
    /**
     * Get the OIDC userinfo.
     *
     * Note: requires the `openid` scope.
     * @see [Get OpenID User Information (docs.discord.food)](https://docs.discord.food/topics/oauth2#get-openid-user-information)
     */
    getOIDCUserInfo(): Promise<Types.OAuth.OIDCUserInfo>;
    /**
     * Get an application's role connection metadata records.
     * @param applicationID The ID of the application.
     * @caching This method **does not** cache its result.
     * @see [Get Application Role Connection Metadata Records](https://discord.com/developers/docs/resources/application-role-connection-metadata#get-application-role-connection-metadata-records)
     */
    getRoleConnectionsMetadata(applicationID: string): Promise<Array<Types.OAuth.RoleConnectionMetadata>>;
    /**
     * Get the authenticated user's role connection object for an application. This requires the `role_connections.write` scope.
     * @param applicationID The ID of the application.
     * @caching This method **does not** cache its result.
     * @see [Get Current User Application Role Connection](https://discord.com/developers/docs/resources/user#get-current-user-application-role-connection)
     */
    getUserRoleConnection(applicationID: string): Promise<Types.OAuth.RoleConnection>;
    /**
     * Refresh an existing access token.
     * @param options The options for refreshing the token.
     * @caching This method **does not** cache its result.
     * @see [Refresh Token Exchange](https://discord.com/developers/docs/topics/oauth2#authorization-code-grant-refresh-token-exchange-example)
     */
    refreshToken(options: Types.OAuth.RefreshTokenOptions): Promise<Types.OAuth.RefreshTokenResponse>;
    /**
     * Revoke an access token.
     * @param options The options for revoking the token.
     * @caching This method **does not** cache its result.
     * @see [Token Revocation](https://discord.com/developers/docs/topics/oauth2#authorization-code-grant-token-revocation-example)
     */
    revokeToken(options: Types.OAuth.RevokeTokenOptions): Promise<void>;
    /**
     * Update an application's role connections metadata.
     * @param applicationID The ID of the application.
     * @param metadata The metadata records.
     * @caching This method **does not** cache its result.
     * @see [Update Application Role Connection Metadata Records](https://discord.com/developers/docs/resources/application-role-connection-metadata#update-application-role-connection-metadata-records)
     */
    updateRoleConnectionsMetadata(applicationID: string, metadata: Array<Types.OAuth.RoleConnectionMetadata>): Promise<Array<Types.OAuth.RoleConnectionMetadata>>;
    /**
     * Update the authenticated user's role connection object for an application. This requires the `role_connections.write` scope.
     * @param applicationID The ID of the application.
     * @param data The metadata to update.
     * @caching This method **does not** cache its result.
     * @see [Update Current User Application Role Connection](https://discord.com/developers/docs/resources/user#update-current-user-application-role-connection)
     */
    updateUserRoleConnection(applicationID: string, data: Types.OAuth.UpdateUserApplicationRoleConnectionOptions): Promise<Types.OAuth.RoleConnection>;
}
