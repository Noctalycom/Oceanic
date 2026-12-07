/** @module REST/Channels */
import Lobby from "../structures/Lobby";
import LobbyMember from "../structures/LobbyMember";
import type RESTManager from "../rest/RESTManager";
import type { CreateLobbyOptions, AddLobbyMemberOptions, EditLobbyOptions } from "../types/lobbies";
import type * as Types from "../types/namespaced";
/** Various methods for interacting with lobbies. Located at {@link Client#rest | Client#rest}{@link RESTManager#lobbies | .lobbies}. */
export default class Lobbies {
    private _manager;
    constructor(manager: RESTManager);
    private _getBearerAuth;
    /**
     * Add a member to a lobby.
     * @param lobbyID The ID of the lobby to add the member to.
     * @param userID The ID of the user to add to the lobby.
     * @param options The options for adding the member to the lobby.
     * @see [Add a Member to a Lobby](https://discord.com/developers/docs/resources/lobby#add-a-member-to-a-lobby)
     */
    addMember(lobbyID: string, userID: string, options?: AddLobbyMemberOptions): Promise<LobbyMember>;
    /**
     * Bulk update members in a lobby.
     * @param lobbyID The ID of the lobby to update members in.
     * @param members The members to update.
     * @see [Bulk Update Lobby Members](https://discord.com/developers/docs/resources/lobby#bulk-update-lobby-members)
     */
    bulkUpdateMembers(lobbyID: string, members: Array<Types.Lobbies.BulkUpdateLobbyMemberOptions>): Promise<Array<LobbyMember>>;
    /**
     * Create a new lobby.
     * @param options The options for creating the lobby.
     * @caching This method **does not** cache its result.
     * @see [Create Lobby](https://discord.com/developers/docs/resources/lobby#create-lobby)
     */
    create(options?: CreateLobbyOptions): Promise<Lobby>;
    /**
     * Create an invite for the current user to join a lobby's linked channel. This requires bearer token authentication.
     * @param lobbyID The ID of the lobby to create the invite for.
     * @param accessToken An optional access token to use instead of the client's token. This overrides the client's auth.
     * @see [Create Lobby Channel Invite for Self](https://discord.com/developers/docs/resources/lobby#create-lobby-channel-invite-for-self)
     */
    createCurrentUserInvite(lobbyID: string, accessToken?: string): Promise<Types.Lobbies.LobbyInvite>;
    /**
     * Create an invite for a user to join a lobby's linked channel. This requires bearer token authentication.
     * @param lobbyID The ID of the lobby to create the invite for.
     * @param userID The ID of the user to create the invite for.
     * @param accessToken An optional access token to use instead of the client's token. This overrides the client's auth.
     * @see [Create Lobby Channel Invite for User](https://discord.com/developers/docs/resources/lobby#create-lobby-channel-invite-for-user)
     */
    createInvite(lobbyID: string, userID: string, accessToken?: string): Promise<Types.Lobbies.LobbyInvite>;
    /**
     * Create a message in a lobby. This requires bearer token authentication.
     * @param lobbyID The ID of the lobby to create the message in.
     * @param options The options for creating the message.
     * @param accessToken An optional access token to use instead of the client's token. This overrides the client's auth.
     * @see [Send Lobby Message](https://discord.com/developers/docs/resources/lobby#send-lobby-message)
     */
    createMessage(lobbyID: string, options: Types.Lobbies.CreateLobbyMessageOptions, accessToken?: string): Promise<Types.Lobbies.LobbyMessage>;
    /**
     * Delete a lobby.
     * @param lobbyID The ID of the lobby to delete.
     * @see [Delete Lobby](https://discord.com/developers/docs/resources/lobby#delete-lobby)
     */
    delete(lobbyID: string): Promise<void>;
    /**
     * Edit a lobby.
     * @param lobbyID The ID of the lobby to edit.
     * @param options The options for editing the lobby.
     * @see [Modify Lobby](https://discord.com/developers/docs/resources/lobby#modify-lobby)
     */
    edit(lobbyID: string, options: EditLobbyOptions): Promise<Lobby>;
    /**
     * Get a lobby.
     * @param lobbyID The ID of the lobby to retrieve.
     * @see [Get Lobby](https://discord.com/developers/docs/resources/lobby#get-lobby)
     */
    get(lobbyID: string): Promise<Lobby>;
    /**
     * Get messages in a lobby. This requires bearer token authentication.
     * @param lobbyID The ID of the lobby to get messages from.
     * @param options The options for getting the messages.
     * @param accessToken An optional access token to use instead of the client's token. This overrides the client's auth.
     * @see [Get Lobby Messages](https://discord.com/developers/docs/resources/lobby#get-lobby-messages)
     */
    getMessages(lobbyID: string, options?: Types.Lobbies.GetLobbyMessagesOptions, accessToken?: string): Promise<Array<Types.Lobbies.LobbyMessage>>;
    /**
     * Join an existing lobby or create a new lobby.
     * @param options The options for joining or creating the lobby.
     * @caching This method **does not** cache its result.
     * @see [Create or Join Lobby](https://discord.com/developers/docs/resources/lobby#create-or-join-lobby)
     */
    joinOrCreate(options: Types.Lobbies.JoinLobbyOptions): Promise<Lobby>;
    /**
     * Leave a lobby. This requires bearer token authentication.
     * @param lobbyID The ID of the lobby to leave.
     * @param accessToken An optional access token to use instead of the client's token. This overrides the client's auth.
     * @see [Leave Lobby](https://discord.com/developers/docs/resources/lobby#leave-lobby)
     */
    leave(lobbyID: string, accessToken?: string): Promise<void>;
    /**
     * Link a lobby to a channel. This requires bearer token authentication and the `CAN_LINK_LOBBY` flag on the member.
     * @param lobbyID The ID of the lobby to link the channel to.
     * @param channelID The ID of the channel to link the lobby to.
     * @param accessToken An optional access token to use instead of the client's token. This overrides the client's auth.
     * @see [Link Channel to Lobby](https://discord.com/developers/docs/resources/lobby#link-channel-to-lobby)
     */
    linkChannel(lobbyID: string, channelID: string | undefined, accessToken?: string): Promise<Lobby>;
    /**
     * Remove a member from a lobby.
     * @param lobbyID The ID of the lobby to remove the member from.
     * @param userID The ID of the user to remove from the lobby.
     * @see [Remove a Member from a Lobby](https://discord.com/developers/docs/resources/lobby#remove-a-member-from-a-lobby)
     */
    removeMember(lobbyID: string, userID: string): Promise<void>;
    /**
     * Unlink a lobby from a channel. This requires bearer token authentication and the `CAN_LINK_LOBBY` flag on the member.
     * @param lobbyID The ID of the lobby to unlink the channel from.
     * @param accessToken An optional access token to use instead of the client's token. This overrides the client's auth.
     * @see [Unlink Channel from Lobby](https://discord.com/developers/docs/resources/lobby#unlink-channel-from-lobby)
     */
    unlinkChannel(lobbyID: string, accessToken?: string): Promise<Lobby>;
    /**
     * Update the moderation metadata for a message in a lobby.
     * @param lobbyID The ID of the lobby the message is in.
     * @param messageID The ID of the message to update the metadata for.
     * @param metadata The metadata to set for the message.
     * @see [Update Lobby Message Moderation Metadata](https://discord.com/developers/docs/resources/lobby#update-lobby-message-moderation-metadata)
     */
    updateMessageModerationMetadata(lobbyID: string, messageID: string, metadata: Record<string, string>): Promise<void>;
}
