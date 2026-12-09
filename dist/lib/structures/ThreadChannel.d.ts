import TypedCollection from "../util/TypedCollection";
import GuildChannel from "./GuildChannel";
import Message from "./Message";
import type AnnouncementChannel from "./AnnouncementChannel";
import type ForumChannel from "./ForumChannel";
import type MediaChannel from "./MediaChannel";
import type Member from "./Member";
import type Permission from "./Permission";
import type TextChannel from "./TextChannel";
import type User from "./User";
import type Client from "../Client";
import type * as Types from "../types/namespaced";
/** Represents a guild thread channel. */
export default class ThreadChannel<CH extends Types.Channels.AnyThreadChannel = Types.Channels.AnyThreadChannel> extends GuildChannel {
    private _messages?;
    /** The ID of last message sent in this channel. */
    lastMessageID: string | null;
    /** The approximate number of members in this thread. Stops counting after 50. */
    memberCount: number;
    /** The members of this thread. */
    members: Array<Types.Channels.ThreadMember>;
    /** The number of messages (not including the initial message or deleted messages) in the thread. Stops counting after 50. */
    messageCount: number;
    /** The owner of this thread. */
    owner?: User;
    /** The ID of the owner of this thread. */
    ownerID: string;
    parentID: string;
    /** The amount of seconds between non-moderators sending messages. */
    rateLimitPerUser: number;
    /** The [thread metadata](https://discord.com/developers/docs/resources/channel#thread-metadata-object-thread-metadata-structure) associated with this thread. */
    threadMetadata: Types.Channels.ThreadMetadata | Types.Channels.PrivateThreadMetadata;
    /** The total number of messages ever sent in the thread. Includes deleted messages. */
    totalMessageSent: number;
    type: Types.Channels.ThreadChannels;
    constructor(data: Types.Channels.RawThreadChannel, client: Client);
    /** The cached messages in this channel. Lazily allocated on first access. */
    get messages(): TypedCollection<Types.Channels.RawMessage, Message<CH>>;
    /**
     * The parent of this thread, a {@link TextChannel}, {@link AnnouncementChannel}, {@link ForumChannel}, or {@link MediaChannel}.
     * @returns If undefined, no attempt was made to resolve the parent channel. If null, the parent channel was attempted to be resolved but was not found in the client's cache.
     */
    get parent(): TextChannel | AnnouncementChannel | ForumChannel | MediaChannel | null | undefined;
    protected update(data: Partial<Types.Channels.RawThreadChannel>): void;
    /**
     * Add a member to this thread.
     * @param userID The ID of the user to add to the thread.
     */
    addMember(userID: string): Promise<void>;
    /**
     * Create a message in this thread.
     * @param options The options for creating the message.
     */
    createMessage(options: Types.Channels.CreateMessageOptions): Promise<Message<CH>>;
    /**
     * Create a message in this thread.
     * @param content The content for creating the message
     * @param options The options for creating the message.
     */
    createMessage(content: string, options?: Types.Channels.CreateMessageOptions): Promise<Message<CH>>;
    /**
     * Add a reaction to a message in this thread.
     * @param messageID The ID of the message to add a reaction to.
     * @param emoji The reaction to add to the message. `name:id` for custom emojis, and the unicode codepoint for default emojis.
     */
    createReaction(messageID: string, emoji: string): Promise<void>;
    /**
     * Delete a message in this thread.
     * @param messageID The ID of the message to delete.
     */
    deleteMessage(messageID: string): Promise<void>;
    /** @deprecated Discord no longer supports audit log reasons for deleting messages. This will be removed in `1.17.0`. */
    deleteMessage(messageID: string, reason?: string): Promise<void>;
    /**
     * Bulk delete messages in this thread.
     * @param messageIDs The IDs of the messages to delete. Any duplicates or messages older than two weeks will cause an error.
     * @param reason The reason for deleting the messages.
     */
    deleteMessages(messageIDs: Array<string>, reason?: string): Promise<number>;
    /**
     * Remove a reaction from a message in this thread.
     * @param messageID The ID of the message to remove a reaction from.
     * @param emoji The reaction to remove from the message. `name:id` for custom emojis, and the unicode codepoint for default emojis.
     * @param user The user to remove the reaction from, `@me` for the current user (default).
     */
    deleteReaction(messageID: string, emoji: string, user?: string): Promise<void>;
    /**
     * Remove all, or a specific emoji's reactions from a message.
     * @param messageID The ID of the message to remove reactions from.
     * @param emoji The reaction to remove from the message. `name:id` for custom emojis, and the unicode codepoint for default emojis. Omit to remove all reactions.
     */
    deleteReactions(messageID: string, emoji?: string): Promise<void>;
    /**
     * Edit a message in this thread.
     * @param messageID The ID of the message to edit.
     * @param options The options for editing the message.
     */
    editMessage(messageID: string, options: Types.Channels.EditMessageOptions): Promise<Message<CH>>;
    /**
     * Edit a message in this thread.
     * @param messageID The ID of the message to edit.
     * @param content The content for editing the message.
     * @param options The options for editing the message.
     */
    editMessage(messageID: string, content: string, options?: Types.Channels.EditMessageOptions): Promise<Message<CH>>;
    /**
     * Get a thread member in this thread.
     * @param userID The ID of the user to get the thread member of.
     */
    getMember(userID: string): Promise<Types.Channels.ThreadMember>;
    /**
     * Get the members of this thread.
     */
    getMembers(): Promise<Array<Types.Channels.ThreadMember>>;
    /**
     * Get a message in this thread.
     * @param messageID The ID of the message to get.
     */
    getMessage(messageID: string): Promise<Message<CH>>;
    /**
     * Get messages in this thread.
     * @param options The options for getting the messages. `before`, `after`, and `around `All are mutually exclusive.
     */
    getMessages(options?: Types.Channels.GetChannelMessagesOptions): Promise<Array<Message<CH>>>;
    /**
     * Get the pinned messages in this thread.
     * @deprecated Use {@link ThreadChannel#getPins | getPins} instead.
     */
    getPinnedMessages(): Promise<Array<Message<CH>>>;
    /**
     * Get the pins in this thread.
     * @param options The options for getting pins.
     */
    getPins(options?: Types.Channels.GetChannelPinsOptions<CH>): Promise<Array<Types.Channels.MessagePin<CH>>>;
    /**
     * Get an async iterator for getting pins in this thread.
     * @param options The options for getting pins.
     */
    getPinsIterator(options?: Types.Channels.GetChannelPinsIteratorOptions<CH>): Types.Channels.MessagePinsIterator<CH>;
    /**
     * Get the users who reacted with a specific emoji on a message.
     * @param messageID The ID of the message to get reactions from.
     * @param emoji The reaction to remove from the message. `name:id` for custom emojis, and the unicode codepoint for default emojis.
     * @param options The options for getting the reactions.
     */
    getReactions(messageID: string, emoji: string, options?: Types.Channels.GetReactionsOptions): Promise<Array<User>>;
    /**
     * Join this thread.
     */
    join(): Promise<void>;
    /**
     * Leave this thread.
     */
    leave(): Promise<void>;
    /**
     * Get the permissions of a member. If providing an id, the member must be cached. The parent channel must be cached as threads themselves do not have permissions.
     * @param member The member to get the permissions of.
     */
    permissionsOf(member: string | Member): Permission;
    /**
     * Pin a message in this thread.
     * @param messageID The ID of the message to pin.
     * @param reason The reason for pinning the message.
     */
    pinMessage(messageID: string, reason?: string): Promise<void>;
    /**
     * Purge an amount of messages from this channel.
     * @param options The options to purge. `before`, `after`, and `around `All are mutually exclusive.
     */
    purge(options: Types.Channels.PurgeOptions<CH>): Promise<number>;
    /**
     * Remove a member from this thread.
     * @param userID The ID of the user to remove from the thread.
     */
    removeMember(userID: string): Promise<void>;
    /**
     * Show a typing indicator in this thread.
     */
    sendTyping(): Promise<void>;
    toJSON(): Types.JSON.JSONThreadChannel;
    /**
     * Unpin a message in this thread.
     * @param messageID The ID of the message to unpin.
     * @param reason The reason for unpinning the message.
     */
    unpinMessage(messageID: string, reason?: string): Promise<void>;
}
