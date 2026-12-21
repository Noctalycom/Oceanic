"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const tslib_1 = require("tslib");
/** @module Channel */
const Constants_1 = require("../Constants");
const Base_1 = tslib_1.__importDefault(require("./Base"));
/** Represents a channel. */
class Channel extends Base_1.default {
    /** The {@link Constants~ChannelFlags | flags } of this channel. */
    flags;
    /** The [type](https://discord.com/developers/docs/resources/channel#channel-object-channel-types) of this channel. */
    type;
    constructor(data, client) {
        super(data.id, client);
        this.flags = data.flags ?? 0;
        this.type = data.type;
    }
    static from(data, client) {
        switch (data.type) {
            case Constants_1.ChannelTypes.GUILD_TEXT: {
                return new TextChannel(data, client);
            }
            case Constants_1.ChannelTypes.DM: {
                return new PrivateChannel(data, client);
            }
            case Constants_1.ChannelTypes.GUILD_VOICE: {
                return new VoiceChannel(data, client);
            }
            case Constants_1.ChannelTypes.GROUP_DM: {
                return new GroupChannel(data, client);
            }
            case Constants_1.ChannelTypes.GUILD_CATEGORY: {
                return new CategoryChannel(data, client);
            }
            case Constants_1.ChannelTypes.GUILD_ANNOUNCEMENT: {
                return new AnnouncementChannel(data, client);
            }
            case Constants_1.ChannelTypes.ANNOUNCEMENT_THREAD: {
                return new AnnouncementThreadChannel(data, client);
            }
            case Constants_1.ChannelTypes.PUBLIC_THREAD: {
                return new PublicThreadChannel(data, client);
            }
            case Constants_1.ChannelTypes.PRIVATE_THREAD: {
                return new PrivateThreadChannel(data, client);
            }
            case Constants_1.ChannelTypes.GUILD_STAGE_VOICE: {
                return new StageChannel(data, client);
            }
            case Constants_1.ChannelTypes.GUILD_FORUM: {
                return new ForumChannel(data, client);
            }
            case Constants_1.ChannelTypes.GUILD_MEDIA: {
                return new MediaChannel(data, client);
            }
            case Constants_1.ChannelTypes.GUILD_SERVER_HUB: {
                return new ServerHubChannel(data, client);
            }
            default: {
                const guildChannel = "guild_id" in data && !!data.guild_id;
                // known types without their own class are expected here, only warn for ones we don't know about at all
                if (Constants_1.ChannelTypes[data.type] === undefined) {
                    client.emit("warn", `Unknown channel type ${data.type}, falling back to ${guildChannel ? "GuildChannel" : "Channel"}.`);
                }
                // so guild channels without their own class still have their guild, name, etc
                if (guildChannel) {
                    return new GuildChannel(data, client);
                }
                return new Channel(data, client);
            }
        }
    }
    /** A string that will mention this channel. */
    get mention() {
        return `<#${this.id}>`;
    }
    update(data) {
        if (data.flags !== undefined) {
            this.flags = data.flags;
        }
    }
    /**
     * Close a direct message, leave a group channel, or delete a guild channel.
     */
    async delete() {
        await this.client.rest.channels.delete(this.id);
    }
    toJSON() {
        return {
            ...super.toJSON(),
            flags: this.flags,
            type: this.type,
        };
    }
}
exports.default = Channel;
// Yes this sucks, but it works. That's the important part. Circular imports are hell.
/* eslint-disable @typescript-eslint/no-require-imports */
const TextChannel = require("./TextChannel").default;
const PrivateChannel = require("./PrivateChannel").default;
const VoiceChannel = require("./VoiceChannel").default;
const CategoryChannel = require("./CategoryChannel").default;
const GroupChannel = require("./GroupChannel").default;
const AnnouncementChannel = require("./AnnouncementChannel").default;
const PublicThreadChannel = require("./PublicThreadChannel").default;
const PrivateThreadChannel = require("./PrivateThreadChannel").default;
const AnnouncementThreadChannel = require("./AnnouncementThreadChannel").default;
const StageChannel = require("./StageChannel").default;
const ForumChannel = require("./ForumChannel").default;
const MediaChannel = require("./MediaChannel").default;
const ServerHubChannel = require("./ServerHubChannel").default;
const GuildChannel = require("./GuildChannel").default;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiQ2hhbm5lbC5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2xpYi9zdHJ1Y3R1cmVzL0NoYW5uZWwudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7O0FBQUEsc0JBQXNCO0FBQ3RCLDRDQUE0QztBQUU1QywwREFBMEI7QUFLMUIsNEJBQTRCO0FBQzVCLE1BQXFCLE9BQVEsU0FBUSxjQUFJO0lBQ3JDLG1FQUFtRTtJQUNuRSxLQUFLLENBQVM7SUFDZCxzSEFBc0g7SUFDdEgsSUFBSSxDQUFlO0lBQ25CLFlBQVksSUFBK0IsRUFBRSxNQUFjO1FBQ3ZELEtBQUssQ0FBQyxJQUFJLENBQUMsRUFBRSxFQUFFLE1BQU0sQ0FBQyxDQUFDO1FBQ3ZCLElBQUksQ0FBQyxLQUFLLEdBQUcsSUFBSSxDQUFDLEtBQUssSUFBSSxDQUFDLENBQUM7UUFDN0IsSUFBSSxDQUFDLElBQUksR0FBRyxJQUFJLENBQUMsSUFBSSxDQUFDO0lBQzFCLENBQUM7SUFFRCxNQUFNLENBQUMsSUFBSSxDQUFrRSxJQUErQixFQUFFLE1BQWM7UUFDeEgsUUFBUSxJQUFJLENBQUMsSUFBSSxFQUFFLENBQUM7WUFDaEIsS0FBSyx3QkFBWSxDQUFDLFVBQVUsQ0FBQyxDQUFDLENBQUM7Z0JBQzNCLE9BQU8sSUFBSSxXQUFXLENBQUMsSUFBcUMsRUFBRSxNQUFNLENBQU0sQ0FBQztZQUMvRSxDQUFDO1lBQ0QsS0FBSyx3QkFBWSxDQUFDLEVBQUUsQ0FBQyxDQUFDLENBQUM7Z0JBQ25CLE9BQU8sSUFBSSxjQUFjLENBQUMsSUFBd0MsRUFBRSxNQUFNLENBQU0sQ0FBQztZQUNyRixDQUFDO1lBQ0QsS0FBSyx3QkFBWSxDQUFDLFdBQVcsQ0FBQyxDQUFDLENBQUM7Z0JBQzVCLE9BQU8sSUFBSSxZQUFZLENBQUMsSUFBc0MsRUFBRSxNQUFNLENBQU0sQ0FBQztZQUNqRixDQUFDO1lBQ0QsS0FBSyx3QkFBWSxDQUFDLFFBQVEsQ0FBQyxDQUFDLENBQUM7Z0JBQ3pCLE9BQU8sSUFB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