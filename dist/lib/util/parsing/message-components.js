"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.toRaw = exports.arrayFromRaw = exports.fromRaw = void 0;
const Constants_1 = require("../../Constants");
function unfurledMediaItemFromRaw(media) {
    return {
        attachmentID: media.attachment_id,
        contentScanMetadata: media.content_scan_metadata === undefined ? undefined : { flags: media.content_scan_metadata.flags },
        contentType: media.content_type,
        flags: media.flags,
        height: media.height,
        placeholder: media.placeholder,
        placeholderVersion: media.placeholder_version,
        proxyURL: media.proxy_url,
        url: media.url,
        width: media.width,
    };
}
function unfurledMediaItemToRaw(media) {
    return {
        attachment_id: media.attachmentID,
        content_scan_metadata: media.contentScanMetadata === undefined ? undefined : { flags: media.contentScanMetadata.flags },
        content_type: media.contentType,
        flags: media.flags,
        height: media.height,
        placeholder: media.placeholder,
        placeholder_version: media.placeholderVersion,
        proxy_url: media.proxyURL,
        url: media.url,
        width: media.width,
    };
}
function checkpointGuildFromRaw(guild) {
    if (!guild)
        return undefined;
    return { guildIcon: guild.guild_icon, guildID: guild.guild_id, guildName: guild.guild_name };
}
function checkpointGuildToRaw(guild) {
    if (!guild)
        return undefined;
    return { guild_icon: guild.guildIcon, guild_id: guild.guildID, guild_name: guild.guildName };
}
function checkpointEmojiFromRaw(emoji) {
    if (!emoji)
        return undefined;
    return { emojiID: emoji.emoji_id, emojiName: emoji.emoji_name };
}
function checkpointEmojiToRaw(emoji) {
    if (!emoji)
        return undefined;
    return { emoji_id: emoji.emojiID, emoji_name: emoji.emojiName };
}
function checkpointGameFromRaw(game) {
    if (!game)
        return undefined;
    return { applicationID: game.application_id, applicationImageID: game.application_image_id, applicationName: game.application_name };
}
function checkpointGameToRaw(game) {
    if (!game)
        return undefined;
    return { application_id: game.applicationID, application_image_id: game.applicationImageID, application_name: game.applicationName };
}
function checkpointDataFromRaw(data, warn) {
    switch (data.version) {
        case Constants_1.CheckpointVersions.V2025: {
            return {
                cardID: data.card_id,
                numEmojisSent: data.num_emojis_sent,
                numMessagesSent: data.num_messages_sent,
                powerLevel: data.power_level,
                powerLevelPercentile: data.power_level_percentile,
                topEmoji: checkpointEmojiFromRaw(data.top_emoji),
                topGame: checkpointGameFromRaw(data.top_game),
                topGuild: checkpointGuildFromRaw(data.top_guild),
                totalVoiceMinutes: data.total_voice_minutes,
                version: data.version,
            };
        }
        case Constants_1.CheckpointVersions.V2026: {
            const stats = data.stats;
            return {
                cardColorPalette: data.card_color_palette ?? Constants_1.CheckpointCardColorPalettes.NONE,
                character: data.character ?? undefined,
                stats: stats ? {
                    numEmojisSent: stats.num_emojis_sent,
                    numMessagesSent: stats.num_messages_sent,
                    powerLevel: stats.power_level,
                    powerLevelPercentile: stats.power_level_percentile,
                    topEmoji: checkpointEmojiFromRaw(stats.top_emoji),
                    topGame: checkpointGameFromRaw(stats.top_game),
                    topGuild: checkpointGuildFromRaw(stats.top_guild),
                    topGuildNumDaysInteracted: stats.top_guild_num_days_interacted,
                    totalDaysPlayed: stats.total_days_played,
                    totalVoiceMinutes: stats.total_voice_minutes,
                } : undefined,
                version: data.version,
            };
        }
        default: {
            warn?.(`Unknown checkpoint card version ${data.version}, ignoring it.`);
            return null;
        }
    }
}
function checkpointDataToRaw(data) {
    switch (data.version) {
        case Constants_1.CheckpointVersions.V2025: {
            return {
                card_id: data.cardID,
                num_emojis_sent: data.numEmojisSent,
                num_messages_sent: data.numMessagesSent,
                power_level: data.powerLevel,
                power_level_percentile: data.powerLevelPercentile,
                top_emoji: checkpointEmojiToRaw(data.topEmoji),
                top_game: checkpointGameToRaw(data.topGame),
                top_guild: checkpointGuildToRaw(data.topGuild),
                total_voice_minutes: data.totalVoiceMinutes,
                version: data.version,
            };
        }
        case Constants_1.CheckpointVersions.V2026: {
            const stats = data.stats;
            return {
                card_color_palette: data.cardColorPalette,
                character: data.character,
                stats: stats ? {
                    num_emojis_sent: stats.numEmojisSent,
                    num_messages_sent: stats.numMessagesSent,
                    power_level: stats.powerLevel,
                    power_level_percentile: stats.powerLevelPercentile,
                    top_emoji: checkpointEmojiToRaw(stats.topEmoji),
                    top_game: checkpointGameToRaw(stats.topGame),
                    top_guild: checkpointGuildToRaw(stats.topGuild),
                    top_guild_num_days_interacted: stats.topGuildNumDaysInteracted,
                    total_days_played: stats.totalDaysPlayed,
                    total_voice_minutes: stats.totalVoiceMinutes,
                } : undefined,
                version: data.version,
            };
        }
    }
}
const FROM_RAW = {
    [Constants_1.ComponentTypes.ACTION_ROW]: (component, warn) => ({
        components: arrayFromRaw(component.components, warn),
        id: component.id,
        type: component.type,
    }),
    [Constants_1.ComponentTypes.BUTTON]: (component) => {
        if (component.style === Constants_1.ButtonStyles.LINK)
            return component;
        if (component.style === Constants_1.ButtonStyles.PREMIUM) {
            return {
                disabled: component.disabled,
                skuID: component.sku_id,
                style: component.style,
                id: component.id,
                type: component.type,
            };
        }
        return {
            customID: component.custom_id,
            disabled: component.disabled,
            emoji: component.emoji,
            label: component.label,
            style: component.style,
            id: component.id,
            type: component.type,
        };
    },
    [Constants_1.ComponentTypes.STRING_SELECT]: component => ({
        customID: component.custom_id,
        disabled: component.disabled,
        maxValues: component.max_values,
        minValues: component.min_values,
        placeholder: component.placeholder,
        required: component.required,
        id: component.id,
        type: component.type,
        options: component.options,
    }),
    [Constants_1.ComponentTypes.TEXT_INPUT]: component => ({
        customID: component.custom_id,
        label: component.label,
        maxLength: component.max_length,
        minLength: component.min_length,
        placeholder: component.placeholder,
        required: component.required,
        style: component.style,
        id: component.id,
        type: component.type,
        value: component.value,
    }),
    [Constants_1.ComponentTypes.USER_SELECT]: component => ({
        customID: component.custom_id,
        defaultValues: component.default_values,
        disabled: component.disabled,
        maxValues: component.max_values,
        minValues: component.min_values,
        placeholder: component.placeholder,
        required: component.required,
        id: component.id,
        type: component.type,
    }),
    [Constants_1.ComponentTypes.ROLE_SELECT]: component => ({
        customID: component.custom_id,
        defaultValues: component.default_values,
        disabled: component.disabled,
        maxValues: component.max_values,
        minValues: component.min_values,
        placeholder: component.placeholder,
        required: component.required,
        id: component.id,
        type: component.type,
    }),
    [Constants_1.ComponentTypes.MENTIONABLE_SELECT]: component => ({
        customID: component.custom_id,
        defaultValues: component.default_values,
        disabled: component.disabled,
        maxValues: component.max_values,
        minValues: component.min_values,
        placeholder: component.placeholder,
        required: component.required,
        id: component.id,
        type: component.type,
    }),
    [Constants_1.ComponentTypes.CHANNEL_SELECT]: component => ({
        customID: component.custom_id,
        channelTypes: component.channel_types,
        defaultValues: component.default_values,
        disabled: component.disabled,
        maxValues: component.max_values,
        minValues: component.min_values,
        placeholder: component.placeholder,
        required: component.required,
        id: component.id,
        type: component.type,
    }),
    [Constants_1.ComponentTypes.TEXT_DISPLAY]: component => ({
        content: component.content,
        id: component.id,
        type: component.type,
    }),
    [Constants_1.ComponentTypes.THUMBNAIL]: component => ({
        description: component.description,
        media: unfurledMediaItemFromRaw(component.media),
        size: component.size,
        spoiler: component.spoiler,
        id: component.id,
        type: component.type,
    }),
    [Constants_1.ComponentTypes.MEDIA_GALLERY]: component => ({
        items: component.items.map(i => ({
            description: i.description,
            media: unfurledMediaItemFromRaw(i.media),
            spoiler: i.spoiler,
        })),
        id: component.id,
        type: component.type,
    }),
    [Constants_1.ComponentTypes.FILE]: component => ({
        file: unfurledMediaItemFromRaw(component.file),
        name: component.name,
        size: component.size,
        spoiler: component.spoiler,
        id: component.id,
        type: component.type,
    }),
    [Constants_1.ComponentTypes.SEPARATOR]: component => ({
        divider: component.divider,
        spacing: component.spacing,
        id: component.id,
        type: component.type,
    }),
    [Constants_1.ComponentTypes.CONTENT_INVENTORY_ENTRY]: component => component,
    [Constants_1.ComponentTypes.CONTAINER]: (component, warn) => ({
        accentColor: component.accent_color,
        components: arrayFromRaw(component.components, warn),
        spoiler: component.spoiler,
        id: component.id,
        type: component.type,
    }),
    [Constants_1.ComponentTypes.SECTION]: (component, warn) => {
        const accessory = fromRaw(component.accessory, warn);
        if (accessory === null)
            return null;
        return {
            id: component.id,
            type: component.type,
            accessory,
            components: arrayFromRaw(component.components, warn),
        };
    },
    [Constants_1.ComponentTypes.LABEL]: (component, warn) => {
        const child = fromRaw(component.component, warn);
        if (child === null)
            return null;
        return {
            id: component.id,
            type: component.type,
            label: component.label,
            description: component.description,
            component: child,
        };
    },
    [Constants_1.ComponentTypes.FILE_UPLOAD]: component => ({
        customID: component.custom_id,
        fileTypes: component.file_types,
        id: component.id,
        maxValues: component.max_values,
        minValues: component.min_values,
        required: component.required,
        type: component.type,
    }),
    [Constants_1.ComponentTypes.CHECKPOINT_CARD]: (component, warn) => {
        const checkpointData = checkpointDataFromRaw(component.checkpoint_data, warn);
        if (checkpointData === null)
            return null;
        return {
            checkpointData,
            id: component.id,
            type: component.type,
        };
    },
    [Constants_1.ComponentTypes.RADIO_GROUP]: component => ({
        customID: component.custom_id,
        required: component.required,
        options: component.options.map(o => ({
            default: o.default,
            description: o.description,
            label: o.label,
            value: o.value,
        })),
        id: component.id,
        type: component.type,
    }),
    [Constants_1.ComponentTypes.CHECKBOX]: component => ({
        customID: component.custom_id,
        default: component.default,
        id: component.id,
        type: component.type,
    }),
    [Constants_1.ComponentTypes.CHECKBOX_GROUP]: component => ({
        customID: component.custom_id,
        maxValues: component.max_values,
        minValues: component.min_values,
        options: component.options.map(o => ({
            default: o.default,
            description: o.description,
            label: o.label,
            value: o.value,
        })),
        required: component.required,
        id: component.id,
        type: component.type,
    }),
    [Constants_1.ComponentTypes.COLLAPSIBLE]: (component, warn) => ({
        items: component.items.map(i => ({
            components: arrayFromRaw(i.components, warn),
            description: i.description,
            expanded: i.expanded,
            label: i.label,
        })),
        id: component.id,
        type: component.type,
    }),
    [Constants_1.ComponentTypes.OVERFLOW_MENU]: (component, warn) => ({
        groups: component.groups.map(g => ({
            components: arrayFromRaw(g.components, warn),
            label: g.label,
        })),
        id: component.id,
        type: component.type,
    }),
    [Constants_1.ComponentTypes.MENU_ACTION_ITEM]: (component) => {
        if (component.style === Constants_1.MenuActionItemStyles.LINK)
            return component;
        return {
            customID: component.custom_id,
            description: component.description,
            disabled: component.disabled,
            emoji: component.emoji,
            label: component.label,
            style: component.style,
            id: component.id,
            type: component.type,
        };
    },
    [Constants_1.ComponentTypes.COLOR_PICKER]: component => ({
        customID: component.custom_id,
        default: component.default,
        required: component.required,
        id: component.id,
        type: component.type,
    }),
};
function fromRaw(component, warn) {
    const func = FROM_RAW[component.type];
    if (func === undefined) {
        warn?.(`Unknown component type ${component.type}, ignoring it.`);
        return null;
    }
    return func(component, warn);
}
exports.fromRaw = fromRaw;
function arrayFromRaw(components, warn) {
    return components.map(c => fromRaw(c, warn)).filter((c) => c !== null);
}
exports.arrayFromRaw = arrayFromRaw;
const TO_RAW = {
    [Constants_1.ComponentTypes.ACTION_ROW]: component => ({
        id: component.id,
        type: component.type,
        components: component.components.map(c => toRaw(c)),
    }),
    [Constants_1.ComponentTypes.BUTTON]: (component) => {
        if (component.style === Constants_1.ButtonStyles.LINK)
            return component;
        if (component.style === Constants_1.ButtonStyles.PREMIUM) {
            return {
                disabled: component.disabled,
                sku_id: component.skuID,
                style: component.style,
                id: component.id,
                type: component.type,
            };
        }
        return {
            custom_id: component.customID,
            disabled: component.disabled,
            emoji: component.emoji,
            label: component.label,
            style: component.style,
            id: component.id,
            type: component.type,
        };
    },
    [Constants_1.ComponentTypes.STRING_SELECT]: component => ({
        custom_id: component.customID,
        disabled: component.disabled,
        max_values: component.maxValues,
        min_values: component.minValues,
        placeholder: component.placeholder,
        required: component.required,
        options: component.options,
        id: component.id,
        type: component.type,
    }),
    [Constants_1.ComponentTypes.TEXT_INPUT]: component => ({
        custom_id: component.customID,
        label: component.label,
        max_length: component.maxLength,
        min_length: component.minLength,
        placeholder: component.placeholder,
        required: component.required,
        style: component.style,
        id: component.id,
        type: component.type,
        value: component.value,
    }),
    [Constants_1.ComponentTypes.USER_SELECT]: component => ({
        custom_id: component.customID,
        default_values: component.defaultValues,
        disabled: component.disabled,
        max_values: component.maxValues,
        min_values: component.minValues,
        placeholder: component.placeholder,
        required: component.required,
        id: component.id,
        type: component.type,
    }),
    [Constants_1.ComponentTypes.ROLE_SELECT]: component => ({
        custom_id: component.customID,
        default_values: component.defaultValues,
        disabled: component.disabled,
        max_values: component.maxValues,
        min_values: component.minValues,
        placeholder: component.placeholder,
        required: component.required,
        id: component.id,
        type: component.type,
    }),
    [Constants_1.ComponentTypes.MENTIONABLE_SELECT]: component => ({
        custom_id: component.customID,
        default_values: component.defaultValues,
        disabled: component.disabled,
        max_values: component.maxValues,
        min_values: component.minValues,
        placeholder: component.placeholder,
        required: component.required,
        id: component.id,
        type: component.type,
    }),
    [Constants_1.ComponentTypes.CHANNEL_SELECT]: component => ({
        channel_types: component.channelTypes,
        custom_id: component.customID,
        default_values: component.defaultValues,
        disabled: component.disabled,
        max_values: component.maxValues,
        min_values: component.minValues,
        placeholder: component.placeholder,
        required: component.required,
        id: component.id,
        type: component.type,
    }),
    [Constants_1.ComponentTypes.TEXT_DISPLAY]: component => ({
        content: component.content,
        id: component.id,
        type: component.type,
    }),
    [Constants_1.ComponentTypes.THUMBNAIL]: component => ({
        description: component.description,
        media: unfurledMediaItemToRaw(component.media),
        size: component.size,
        spoiler: component.spoiler,
        id: component.id,
        type: component.type,
    }),
    [Constants_1.ComponentTypes.MEDIA_GALLERY]: component => ({
        items: component.items.map(i => ({
            description: i.description,
            media: unfurledMediaItemToRaw(i.media),
            spoiler: i.spoiler,
        })),
        id: component.id,
        type: component.type,
    }),
    [Constants_1.ComponentTypes.FILE]: component => ({
        file: unfurledMediaItemToRaw(component.file),
        name: component.name,
        size: component.size,
        spoiler: component.spoiler,
        id: component.id,
        type: component.type,
    }),
    [Constants_1.ComponentTypes.SEPARATOR]: component => ({
        divider: component.divider,
        spacing: component.spacing,
        id: component.id,
        type: component.type,
    }),
    [Constants_1.ComponentTypes.CONTENT_INVENTORY_ENTRY]: component => component,
    [Constants_1.ComponentTypes.CONTAINER]: component => ({
        accent_color: component.accentColor,
        components: component.components.map(c => toRaw(c)),
        spoiler: component.spoiler,
        id: component.id,
        type: component.type,
    }),
    [Constants_1.ComponentTypes.SECTION]: component => ({
        id: component.id,
        type: component.type,
        accessory: toRaw(component.accessory),
        components: component.components.map(c => toRaw(c)),
    }),
    [Constants_1.ComponentTypes.LABEL]: component => ({
        id: component.id,
        type: component.type,
        label: component.label,
        description: component.description,
        component: toRaw(component.component),
    }),
    [Constants_1.ComponentTypes.FILE_UPLOAD]: component => ({
        custom_id: component.customID,
        file_types: component.fileTypes,
        id: component.id,
        max_values: component.maxValues,
        min_values: component.minValues,
        required: component.required,
        type: component.type,
    }),
    [Constants_1.ComponentTypes.CHECKPOINT_CARD]: component => ({
        checkpoint_data: checkpointDataToRaw(component.checkpointData),
        id: component.id,
        type: component.type,
    }),
    [Constants_1.ComponentTypes.RADIO_GROUP]: component => ({
        custom_id: component.customID,
        required: component.required,
        options: component.options.map(o => ({
            default: o.default,
            description: o.description,
            label: o.label,
            value: o.value,
        })),
        id: component.id,
        type: component.type,
    }),
    [Constants_1.ComponentTypes.CHECKBOX]: component => ({
        custom_id: component.customID,
        default: component.default,
        id: component.id,
        type: component.type,
    }),
    [Constants_1.ComponentTypes.CHECKBOX_GROUP]: component => ({
        custom_id: component.customID,
        max_values: component.maxValues,
        min_values: component.minValues,
        options: component.options.map(o => ({
            default: o.default,
            description: o.description,
            label: o.label,
            value: o.value,
        })),
        required: component.required,
        id: component.id,
        type: component.type,
    }),
    [Constants_1.ComponentTypes.COLLAPSIBLE]: component => ({
        items: component.items.map(i => ({
            components: i.components.map(c => toRaw(c)),
            description: i.description,
            expanded: i.expanded,
            label: i.label,
        })),
        id: component.id,
        type: component.type,
    }),
    [Constants_1.ComponentTypes.OVERFLOW_MENU]: component => ({
        groups: component.groups.map(g => ({
            components: g.components.map(c => toRaw(c)),
            label: g.label,
        })),
        id: component.id,
        type: component.type,
    }),
    [Constants_1.ComponentTypes.MENU_ACTION_ITEM]: (component) => {
        if (component.style === Constants_1.MenuActionItemStyles.LINK)
            return component;
        return {
            custom_id: component.customID,
            description: component.description,
            disabled: component.disabled,
            emoji: component.emoji,
            label: component.label,
            style: component.style,
            id: component.id,
            type: component.type,
        };
    },
    [Constants_1.ComponentTypes.COLOR_PICKER]: component => ({
        custom_id: component.customID,
        default: component.default,
        required: component.required,
        id: component.id,
        type: component.type,
    }),
};
function toRaw(component) {
    return TO_RAW[component.type](component);
}
exports.toRaw = toRaw;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibWVzc2FnZS1jb21wb25lbnRzLmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4vbGliL3V0aWwvcGFyc2luZy9tZXNzYWdlLWNvbXBvbmVudHMudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7O0FBQUEsK0NBTXlCO0FBSXpCLFNBQVMsd0JBQXdCLENBQUMsS0FBMEM7SUFDeEUsT0FBTztRQUNILFlBQVksRUFBRSxLQUFLLENBQUMsYUFBYTtRQUNqQyxtQkFBbUIsRUFBRSxLQUFLLENBQUMscUJBQXFCLEtBQUssU0FBUyxDQUFDLENBQUMsQ0FBQyxTQUFTLENBQUMsQ0FBQyxDQUFDLEVBQUUsS0FBSyxFQUFFLEtBQUssQ0FBQyxxQkFBcUIsQ0FBQyxLQUFLLEVBQUU7UUFDekgsV0FBVyxFQUFFLEtBQUssQ0FBQyxZQUFZO1FBQy9CLEtBQUssRUFBRSxLQUFLLENBQUMsS0FBSztRQUNsQixNQUFNLEVBQUUsS0FBSyxDQUFDLE1BQU07UUFDcEIsV0FBVyxFQUFFLEtBQUssQ0FBQyxXQUFXO1FBQzlCLGtCQUFrQixFQUFFLEtBQUssQ0FBQyxtQkFBbUI7UUFDN0MsUUFBUSxFQUFFLEtBQUssQ0FBQyxTQUFTO1FBQ3pCLEdBQUcsRUFBRSxLQUFLLENBQUMsR0FBRztRQUNkLEtBQUssRUFBRSxLQUFLLENBQUMsS0FBSztLQUNyQixDQUFDO0FBQ04sQ0FBQztBQUVELFNBQVMsc0JBQXNCLENBQUMsS0FBdUM7SUFDbkUsT0FBTztRQUNILGFBQWEsRUFBRSxLQUFLLENBQUMsWUFBWTtRQUNqQyxxQkFBcUIsRUFBRSxLQUFLLENBQUMsbUJBQW1CLEtBQUssU0FBUyxDQUFDLENBQUMsQ0FBQyxTQUFTLENBQUMsQ0FBQyxDQUFDLEVBQUUsS0FBSyxFQUFFLEtBQUssQ0FBQyxtQkFBbUIsQ0FBQyxLQUFLLEVBQUU7UUFDdkgsWUFBWSxFQUFFLEtBQUssQ0FBQyxXQUFXO1FBQy9CLEtBQUssRUFBRSxLQUFLLENBQUMsS0FBSztRQUNsQixNQUFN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LENBQUMsMEJBQWMsQ0FBQyxhQUFhLENBQUMsRUFBRSxTQUFTLENBQUMsRUFBRSxDQUFDLENBQUM7UUFDMUMsU0FBUyxFQUFFLFNBQVMsQ0FBQyxRQUFRO1FBQzdCLFFBQVEsRUFBRSxTQUFTLENBQUMsUUFBUTtRQUM1QixVQUFVLEVBQUUsU0FBUyxDQUFDLFNBQVM7UUFDL0IsVUFBVSxFQUFFLFNBQVMsQ0FBQyxTQUFTO1FBQy9CLFdBQVcsRUFBRSxTQUFTLENBQUMsV0FBVztRQUNsQyxRQUFRLEVBQUUsU0FBUyxDQUFDLFFBQVE7UUFDNUIsT0FBTyxFQUFFLFNBQVMsQ0FBQyxPQUFPO1FBQzFCLEVBQUUsRUFBRSxTQUFTLENBQUMsRUFBRTtRQUNoQixJQUFJLEVBQUUsU0FBUyxDQUFDLElBQUk7S0FDdkIsQ0FBQztJQUNGLENBQUMsMEJBQWMsQ0FBQyxVQUFVLENBQUMsRUFBRSxTQUFTLENBQUMsRUFBRSxDQUFDLENBQUM7UUFDdkMsU0FBUyxFQUFFLFNBQVMsQ0FBQyxRQUFRO1FBQzdCLEtBQUssRUFBRSxTQUFTLENBQUMsS0FBSztRQUN0QixVQUFVLEVBQUUsU0FBUyxDQUFDLFNBQVM7UUFDL0IsVUFBVSxFQUFFLFNBQVMsQ0FBQyxTQUFTO1FBQy9CLFdBQVcsRUFBRSxTQUFTLENBQUMsV0FBVztRQUNsQyxRQUFRLEVBQUUsU0FBUyxDQUFDLFFBQVE7UUFDNUIsS0FBSyxFQUFFLFNBQVMsQ0FBQyxLQUFLO1FBQ3RCLEVBQUUsRUFBRSxTQUFTLENBQUMsRUFBRTtRQUNoQixJQUFJLEVBQUUsU0FBUyxDQUFDLElBQUk7UUFDcEIsS0FBSyxFQUFFLFNBQVMsQ0FBQyxLQUFLO0tBQ3pCLENBQUM7SUFDRixDQUFDLDBCQUFjLENBQUMsV0FBVyxDQUFDLEVBQUUsU0FBUyxDQUFDLEVBQUUsQ0FBQyxDQUFDO1FBQ3hDLFNBQVMsRUFBRSxTQUFTLENBQUMsUUFBUTtRQUM3QixjQUFjLEVBQUUsU0FBUyxDQUFDLGFBQWE7UUFDdkMsUUFBUSxFQUFFLFNBQVMsQ0FBQyxRQUFRO1FBQzVCLFVBQVUsRUFBRSxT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