import Channel from "./Channel";
import type AnnouncementChannel from "./AnnouncementChannel";
import type CategoryChannel from "./CategoryChannel";
import type ForumChannel from "./ForumChannel";
import type Guild from "./Guild";
import type MediaChannel from "./MediaChannel";
import type Permission from "./Permission";
import type TextChannel from "./TextChannel";
import type Client from "../Client";
import type * as Types from "../types/namespaced";
/** Represents a guild channel. */
export default class GuildChannel extends Channel {
    private _cachedGuild?;
    private _cachedParent?;
    /** The id of the guild this channel is in. */
    guildID: string;
    /** The name of this channel. */
    name: string;
    /** The ID of the parent of this channel, if applicable. */
    parentID: string | null;
    type: Types.Channels.GuildChannels;
    constructor(data: Types.Channels.RawGuildChannel, client: Client);
    /** The guild associated with this channel. This will throw an error if the guild is not cached. */
    get guild(): Guild;
    /** If this channel's metadata has been obfuscated because the client can't view it. Requires the {@link Constants~GatewayCapabilities.CHANNEL_OBFUSCATION | CHANNEL_OBFUSCATION } capability. */
    get isObfuscated(): boolean;
    /**
     * The parent of this channel, if applicable.
     *
     * If the channel is an {@link AnnouncementThread}, {@link PublicThread}, or {@link PrivateThread}, this will be a {@link TextChannel}, {@link AnnouncementChannel}, {@link ForumChannel}, or {@link MediaChannel}.
     *
     * If the channel is a {@link TextChannel}, {@link VoiceChannel}, {@link AnnouncementChannel}, {@link ForumChannel}, or {@link MediaChannel}, this will be a {@link CategoryChannel}.
     * @returns If undefined, no attempt was made to resolve the parent channel. If null, the parent channel was attempted to be resolved but was not found in the client's cache.
     */
    get parent(): TextChannel | AnnouncementChannel | ForumChannel | MediaChannel | CategoryChannel | null | undefined;
    protected update(data: Partial<Types.Channels.RawGuildChannel>): void;
    /**
     * Edit this channel.
     * @param options The options for editing the channel.
     */
    edit(options: Types.Channels.EditChannelOptionsMap[this["type"]]): Promise<this>;
    /**
     * Get the computed permissions of a member in this channel, including their roles and member-specific overwrites. Requires the `VIEW_CHANNEL` permission, and `CONNECT` for voice and stage channels.
     * @param userID The ID of the member.
     * @param options The options for getting the permissions.
     */
    getMemberPermissions(userID: string, options?: Types.Channels.GetChannelPermissionsOptions): Promise<Permission>;
    /**
     * Get the permissions granted by a role together with `@everyone` in this channel, applying their overwrites. Requires the `VIEW_CHANNEL` permission, and `CONNECT` for voice and stage channels.
     * @param roleID The ID of the role.
     * @param options The options for getting the permissions.
     */
    getRolePermissions(roleID: string, options?: Types.Channels.GetChannelPermissionsOptions): Promise<Permission>;
    toJSON(): Types.JSON.JSONGuildChannel;
}
