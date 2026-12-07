"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.warning = exports.WarningCodes = void 0;
var WarningCodes;
(function (WarningCodes) {
    WarningCodes["OCEANIC_CACHE_DISABLED"] = "OCEANIC_CACHE_DISABLED";
    WarningCodes["OCEANIC_COLLECTIONS_LIMIT_WITH_CACHE_DISABLED"] = "OCEANIC_COLLECTIONS_LIMIT_WITH_CACHE_DISABLED";
    WarningCodes["OCEANIC_AUTH_AND_TOKEN_PROVIDED"] = "OCEANIC_AUTH_AND_TOKEN_PROVIDED";
    WarningCodes["OCEANIC_INVITE_UPDATE_INVITE_TARGET_USERS_DEPRECATED"] = "OCEANIC_INVITE_UPDATE_INVITE_TARGET_USERS_DEPRECATED";
    WarningCodes["OCEANIC_CHANNELS_GET_PRIVATE_JOINED_ARCHIVED_THREADS_DEPRECATED"] = "OCEANIC_CHANNELS_GET_PRIVATE_JOINED_ARCHIVED_THREADS_DEPRECATED";
})(WarningCodes || (exports.WarningCodes = WarningCodes = {}));
const WarningOptions = {
    [WarningCodes.OCEANIC_CACHE_DISABLED]: {
        detail: "Set the disableCache option to the literal string \"no-warning\" to disable this warning.",
        message: "Enabling the disableCache option is not recommended. This will break many aspects of the library, as it is not designed to function without cache.",
    },
    [WarningCodes.OCEANIC_COLLECTIONS_LIMIT_WITH_CACHE_DISABLED]: {
        detail: "Remove the collectionsLimit option, or zero out all of the possible options to disable this warning.",
        message: "Providing the collectionsLimit option when the disableCache option has been enabled is redundant. Any provided values will be ignored.",
    },
    [WarningCodes.OCEANIC_AUTH_AND_TOKEN_PROVIDED]: {
        detail: "Remove either the auth or token option to disable this warning.",
        message: "Providing both the token and auth options is redundant. The auth option will be used over token.",
    },
    [WarningCodes.OCEANIC_INVITE_UPDATE_INVITE_TARGET_USERS_DEPRECATED]: {
        message: "Invite#updateInviteTargetUsers is deprecated and will be removed in 1.17.0. Use Invite#updateTargetUsers instead.",
        type: "DeprecationWarning",
    },
    [WarningCodes.OCEANIC_CHANNELS_GET_PRIVATE_JOINED_ARCHIVED_THREADS_DEPRECATED]: {
        message: "Channels#getPrivateJoinedArchivedThreads is deprecated and will be removed in 1.17.0. Use Channels#getJoinedPrivateArchivedThreads instead.",
        type: "DeprecationWarning",
    },
};
const warnedCodes = new Set();
function warning(code) {
    if (warnedCodes.has(code))
        return;
    warnedCodes.add(code);
    const options = WarningOptions[code];
    process.emitWarning(options.message, {
        code,
        detail: options.detail,
        type: options.type,
    });
}
exports.warning = warning;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoid2FybmluZy5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2xpYi91dGlsL3dhcm5pbmcudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7O0FBQUEsSUFBWSxZQU1YO0FBTkQsV0FBWSxZQUFZO0lBQ3BCLGlFQUFpRCxDQUFBO0lBQ2pELCtHQUErRixDQUFBO0lBQy9GLG1GQUFtRSxDQUFBO0lBQ25FLDZIQUE2RyxDQUFBO0lBQzdHLG1KQUFtSSxDQUFBO0FBQ3ZJLENBQUMsRUFOVyxZQUFZLDRCQUFaLFlBQVksUUFNdkI7QUFFRCxNQUFNLGNBQWMsR0FBRztJQUNuQixDQUFDLFlBQVksQ0FBQyxzQkFBc0IsQ0FBQyxFQUFFO1FBQ25DLE1BQU0sRUFBRSwyRkFBMkY7UUFDbkcsT0FBTyxFQUFFLG9KQUFvSjtLQUNoSztJQUNELENBQUMsWUFBWSxDQUFDLDZDQUE2QyxDQUFDLEVBQUU7UUFDMUQsTUFBTSxFQUFFLHNHQUFzRztRQUM5RyxPQUFPLEVBQUUsd0lBQXdJO0tBQ3BKO0lBQ0QsQ0FBQyxZQUFZLENBQUMsK0JBQStCLENBQUMsRUFBRTtRQUM1QyxNQUFNLEVBQUUsaUVBQWlFO1FBQ3pFLE9BQU8sRUFBRSxrR0FBa0c7S0FDOUc7SUFDRCxDQUFDLFlBQVksQ0FBQyxvREFBb0QsQ0FBQyxFQUFFO1FBQ2pFLE9BQU8sRUFBRSxtSEFBbUg7UUFDNUgsSUFBSSxFQUFFLG9CQUFvQjtLQUM3QjtJQUNELENBQUMsWUFBWSxDQUFDLCtEQUErRCxDQUFDLEVBQUU7UUFDNUUsT0FBTyxFQUFFLDZJQUE2STtRQUN0SixJQUFJLEVBQUUsb0JBQW9CO0tBQzdCO0NBQ2dGLENBQUM7QUFFdEYsTUFBTSxXQUFXLEdBQUcsSUFBSSxHQUFHLEVBQWdCLENBQUM7QUFDNUMsU0FBZ0IsT0FBTyxDQUFDLElBQWtCO0lBQ3RDLElBQUksV0FBVyxDQUFDLEdBQUcsQ0FBQyxJQUFJLENBQUM7UUFBRSxPQUFPO0lBQ2xDLFdBQVcsQ0FBQyxHQUFHLENBQUMsSUFBSSxDQUFDLENBQUM7SUFFdEIsTUFBTSxPQUFPLEdBQXdELGNBQWMsQ0FBQyxJQUFJLENBQUMsQ0FBQztJQUMxRixPQUFPLENBQUMsV0FBVyxDQUFDLE9BQU8sQ0FBQyxPQUFPLEVBQUU7UUFDakMsSUFBSTtRQUNKLE1BQU0sRUFBRSxPQUFPLENBQUMsTUFBTTtRQUN0QixJQUFJLEVBQUUsT0FBTyxDQUFDLElBQUk7S0FDckIsQ0FBQyxDQUFDO0FBQ1AsQ0FBQztBQVZELDBCQVVDIn0=