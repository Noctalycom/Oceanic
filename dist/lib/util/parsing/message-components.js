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
};
function toRaw(component) {
    return TO_RAW[component.type](component);
}
exports.toRaw = toRaw;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibWVzc2FnZS1jb21wb25lbnRzLmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4vbGliL3V0aWwvcGFyc2luZy9tZXNzYWdlLWNvbXBvbmVudHMudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7O0FBQUEsK0NBQStEO0FBSS9ELFNBQVMsd0JBQXdCLENBQUMsS0FBMEM7SUFDeEUsT0FBTztRQUNILFlBQVksRUFBRSxLQUFLLENBQUMsYUFBYTtRQUNqQyxtQkFBbUIsRUFBRSxLQUFLLENBQUMscUJBQXFCLEtBQUssU0FBUyxDQUFDLENBQUMsQ0FBQyxTQUFTLENBQUMsQ0FBQyxDQUFDLEVBQUUsS0FBSyxFQUFFLEtBQUssQ0FBQyxxQkFBcUIsQ0FBQyxLQUFLLEVBQUU7UUFDekgsV0FBVyxFQUFFLEtBQUssQ0FBQyxZQUFZO1FBQy9CLEtBQUssRUFBRSxLQUFLLENBQUMsS0FBSztRQUNsQixNQUFNLEVBQUUsS0FBSyxDQUFDLE1BQU07UUFDcEIsV0FBVyxFQUFFLEtBQUssQ0FBQyxXQUFXO1FBQzlCLGtCQUFrQixFQUFFLEtBQUssQ0FBQyxtQkFBbUI7UUFDN0MsUUFBUSxFQUFFLEtBQUssQ0FBQyxTQUFTO1FBQ3pCLEdBQUcsRUFBRSxLQUFLLENBQUMsR0FBRztRQUNkLEtBQUssRUFBRSxLQUFLLENBQUMsS0FBSztLQUNyQixDQUFDO0FBQ04sQ0FBQztBQUVELFNBQVMsc0JBQXNCLENBQUMsS0FBdUM7SUFDbkUsT0FBTztRQUNILGFBQWEsRUFBRSxLQUFLLENBQUMsWUFBWTtRQUNqQyxxQkFBcUIsRUFBRSxLQUFLLENBQUMsbUJBQW1CLEtBQUssU0FBUyxDQUFDLENBQUMsQ0FBQyxTQUFTLENBQUMsQ0FBQyxDQUFDLEVBQUUsS0FBSyxFQUFFLEtBQUssQ0FBQyxtQkFBbUIsQ0FBQyxLQUFLLEVBQUU7UUFDdkgsWUFBWSxFQUFFLEtBQUssQ0FBQyxXQUFXO1FBQy9CLEtBQUssRUFBRSxLQUFLLENBQUMsS0FBSztRQUNsQixNQUFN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