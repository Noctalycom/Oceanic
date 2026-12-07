/** @module REST/Webhooks */
import Message from "../structures/Message";
import Webhook from "../structures/Webhook";
import type RESTManager from "../rest/RESTManager";
import type * as Types from "../types/namespaced";
/** Various methods for interacting with webhooks. Located at {@link Client#rest | Client#rest}{@link RESTManager#webhooks | .webhooks}. */
export default class Webhooks {
    private _manager;
    constructor(manager: RESTManager);
    /**
     * Create a channel webhook.
     * @param channelID The ID of the channel to create the webhook in.
     * @param options The options to create the webhook with.
     * @caching This method **does not** cache its result.
     * @see [Create Webhook](https://discord.com/developers/docs/resources/webhook#create-webhook)
     */
    create(channelID: string, options: Types.Webhooks.CreateWebhookOptions): Promise<Webhook>;
    /**
     * Delete a webhook.
     * @param webhookID The ID of the webhook.
     * @param reason The reason for deleting the webhook.
     * @caching This method **does not** cache its result.
     * @see [Delete Webhook](https://discord.com/developers/docs/resources/webhook#delete-webhook)
     */
    delete(webhookID: string, reason?: string): Promise<void>;
    /**
     * Delete a webhook message.
     * @param webhookID The ID of the webhook.
     * @param token The token of the webhook.
     * @param messageID The ID of the message.
     * @param options The options for deleting the message.
     * @caching This method **does not** cache its result.
     * @see [Delete Webhook Message](https://discord.com/developers/docs/resources/webhook#delete-webhook-message)
     */
    deleteMessage(webhookID: string, token: string, messageID: string, options?: Types.Webhooks.DeleteWebhookMessageOptions): Promise<void>;
    /**
     * Delete a webhook via its token.
     * @param webhookID The ID of the webhook.
     * @param token The token of the webhook.
     * @caching This method **does not** cache its result.
     * @see [Delete Webhook with Token](https://discord.com/developers/docs/resources/webhook#delete-webhook-with-token)
     */
    deleteToken(webhookID: string, token: string): Promise<void>;
    /**
     * Edit a webhook.
     * @param webhookID The ID of the webhook.
     * @param options The options for editing the webhook.
     * @caching This method **does not** cache its result.
     * @see [Modify Webhook](https://discord.com/developers/docs/resources/webhook#modify-webhook)
     */
    edit(webhookID: string, options: Types.Webhooks.EditWebhookOptions): Promise<Webhook>;
    /**
     * Edit a webhook message.
     * @param webhookID The ID of the webhook.
     * @param token The token of the webhook.
     * @param messageID The ID of the message to edit.
     * @param options The options for editing the message.
     * @caching This method **does not** cache its result.
     * @see [Edit Webhook Message](https://discord.com/developers/docs/resources/webhook#edit-webhook-message)
     */
    editMessage<T extends Types.Channels.AnyTextableChannel | Types.Shared.Uncached>(webhookID: string, token: string, messageID: string, options: Types.Webhooks.EditWebhookMessageOptions): Promise<Message<T>>;
    /**
     * Edit a webhook via its token.
     * @param webhookID The ID of the webhook.
     * @param options The options for editing the webhook.
     * @caching This method **does not** cache its result.
     * @see [Modify Webhook with Token](https://discord.com/developers/docs/resources/webhook#modify-webhook-with-token)
     */
    editToken(webhookID: string, token: string, options: Types.Webhooks.EditWebhookTokenOptions): Promise<Webhook>;
    /**
     * Execute a webhook.
     * @param webhookID The ID of the webhook.
     * @param token The token of the webhook.
     * @param options The options for executing the webhook.
     * @caching This method **does not** cache its result.
     * @see [Execute Webhook](https://discord.com/developers/docs/resources/webhook#execute-webhook)
     */
    execute<T extends Types.Channels.AnyTextableChannel | Types.Shared.Uncached>(webhookID: string, token: string, options: Types.Webhooks.ExecuteWebhookWaitOptions): Promise<Message<T>>;
    execute(webhookID: string, token: string, options: Types.Webhooks.ExecuteWebhookOptions): Promise<void>;
    /**
     * Execute a GitHub compatible webhook.
     * @param webhookID The ID of the webhook.
     * @param token The token of the webhook.
     * @param options The options to send. See GitHub's documentation for more information.
     * @caching This method **does not** cache its result.
     * @see [Execute GitHub-Compatible Webhook](https://discord.com/developers/docs/resources/webhook#execute-github-compatible-webhook)
     */
    executeGithub(webhookID: string, token: string, options: Record<string, unknown> & {
        wait: false;
    }): Promise<void>;
    executeGithub<T extends Types.Channels.AnyTextableChannel | Types.Shared.Uncached>(webhookID: string, token: string, options: Record<string, unknown> & {
        wait?: true;
    }): Promise<Message<T>>;
    /**
     * Execute a slack compatible webhook.
     * @param webhookID The ID of the webhook.
     * @param token The token of the webhook.
     * @param options The options to send. See [Slack's Documentation](https://api.slack.com/incoming-webhooks) for more information.
     * @caching This method **does not** cache its result.
     * @see [Execute Slack-Compatible Webhook](https://discord.com/developers/docs/resources/webhook#execute-slack-compatible-webhook)
     */
    executeSlack(webhookID: string, token: string, options: Record<string, unknown> & {
        wait: false;
    }): Promise<void>;
    executeSlack<T extends Types.Channels.AnyTextableChannel | Types.Shared.Uncached>(webhookID: string, token: string, options: Record<string, unknown> & {
        wait?: true;
    }): Promise<Message<T>>;
    /**
     * Get a webhook by ID (and optionally token).
     * @param webhookID The ID of the webhook.
     * @param token The token of the webhook.
     * @caching This method **does not** cache its result.
     * @see [Get Webhook](https://discord.com/developers/docs/resources/webhook#get-webhook)
     * @see [Get Webhook with Token](https://discord.com/developers/docs/resources/webhook#get-webhook-with-token)
     */
    get(webhookID: string, token?: string): Promise<Webhook>;
    /**
     * Get the webhooks in the specified channel.
     * @param channelID The ID of the channel to get the webhooks of.
     * @caching This method **does not** cache its result.
     * @see [Get Channel Webhooks](https://discord.com/developers/docs/resources/webhook#get-channel-webhooks)
     */
    getForChannel(channelID: string): Promise<Array<Webhook>>;
    /**
     * Get the webhooks in the specified guild.
     * @param guildID The ID of the guild to get the webhooks of.
     * @caching This method **does not** cache its result.
     * @see [Get Guild Webhooks](https://discord.com/developers/docs/resources/webhook#get-guild-webhooks)
     */
    getForGuild(guildID: string): Promise<Array<Webhook>>;
    /**
     * Get a webhook message.
     * @param webhookID The ID of the webhook.
     * @param token The token of the webhook.
     * @param messageID The ID of the message.
     * @param threadID The ID of the thread the message is in.
     * @caching This method **does not** cache its result.
     * @see [Get Webhook Message](https://discord.com/developers/docs/resources/webhook#get-webhook-message)
     */
    getMessage<T extends Types.Channels.AnyTextableChannel | Types.Shared.Uncached>(webhookID: string, token: string, messageID: string, threadID?: string): Promise<Message<T>>;
}
