/** @module REST/Users */
import ExtendedUser from "../structures/ExtendedUser";
import type Channels from "./Channels";
import type RESTManager from "../rest/RESTManager";
import type User from "../structures/User";
import type * as Types from "../types/namespaced";
/** Various methods for interacting with users. Located at {@link Client#rest | Client#rest}{@link RESTManager#users | .users}. */
export default class Users {
    private _manager;
    constructor(manager: RESTManager);
    /** Alias for {@link REST/Channels#createDM | Channels#createDM}. */
    get createDM(): typeof Channels.prototype.createDM;
    /**
     * Edit the currently authenticated user.
     * @param options The options to edit with.
     * @caching This method **does not** cache its result.
     * @see [Modify Current User](https://discord.com/developers/docs/resources/user#modify-current-user)
     */
    editSelf(options: Types.Users.EditSelfUserOptions): Promise<ExtendedUser>;
    /**
     * Get a user.
     * @param userID the ID of the user
     * @caching This method **does** cache its result.
     * @caches {@link Client#users | Client#users}
     * @see [Get User](https://discord.com/developers/docs/resources/user#get-user)
     */
    get(userID: string): Promise<User>;
    /**
     * Leave a guild.
     * @param guildID The ID of the guild to leave.
     * @caching This method **does not** cache its result.
     * @see [Leave Guild](https://discord.com/developers/docs/resources/user#leave-guild)
     */
    leaveGuild(guildID: string): Promise<void>;
}
