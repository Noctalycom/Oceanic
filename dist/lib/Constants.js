"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IntegrationTypes = exports.ConnectionServices = exports.ConnectionVisibilityTypes = exports.ThreadAutoArchiveDurations = exports.VideoQualityModes = exports.OverwriteTypes = exports.ThreadOnlyChannelTypes = exports.InteractionChannelTypes = exports.InviteChannelTypes = exports.DMInviteChannelTypes = exports.GuildInviteChannelTypes = exports.VoiceChannelTypes = exports.TextableGuildChannelsWithoutThreadsTypes = exports.TextableChannelsWithoutThreadsTypes = exports.TextableGuildChannelTypes = exports.TextableChannelTypes = exports.EditableChannelTypes = exports.PrivateChannelTypes = exports.GuildChannelsWithoutThreadsTypes = exports.ThreadChannelTypes = exports.GuildChannelTypes = exports.ImplementedChannelTypes = exports.NotImplementedChannelTypes = exports.AnyChannelTypes = exports.ChannelTypes = exports.StickerFormatTypes = exports.StickerTypes = exports.SystemChannelFlags = exports.PremiumTiers = exports.GuildNSFWLevels = exports.VerificationLevels = exports.MFALevels = exports.ExplicitContentFilterLevels = exports.DefaultMessageNotificationLevels = exports.GuildFeatures = exports.ApplicationFlags = exports.InteractionContextTypes = exports.ApplicationIntegrationTypes = exports.UserFlags = exports.PremiumTypes = exports.WebhookTypes = exports.ImageFormats = exports.RESTMethods = exports.MEDIA_PROXY_SIZES = exports.USER_AGENT = exports.VERSION = exports.API_URL = exports.BASE_URL = exports.REST_VERSION = exports.GATEWAY_VERSION = void 0;
exports.GatewayCapabilities = exports.Intents = exports.EntryPointCommandHandlerTypes = exports.InteractionResponseTypes = exports.ApplicationCommandPermissionTypes = exports.ApplicationCommandOptionTypes = exports.ApplicationCommandTypes = exports.AuditLogActionTypes = exports.AutoModerationActionTypes = exports.AutoModerationKeywordPresetTypes = exports.AutoModerationTriggerTypes = exports.AutoModerationEventTypes = exports.StageInstancePrivacyLevels = exports.GuildScheduledEventEntityTypes = exports.GuildScheduledEventStatuses = exports.GuildScheduledEventPrivacyLevels = exports.InviteTargetTypes = exports.InviteTypes = exports.InteractionTypes = exports.MessageActivityTypes = exports.UndeletableMessageTypes = exports.MessageTypes = exports.MessageFlags = exports.TextInputStyles = exports.ThumbnailSizes = exports.MenuActionItemStyles = exports.ButtonStyles = exports.ComponentTypes = exports.OAuthScopes = exports.TeamMembershipState = exports.ForumLayoutTypes = exports.SortOrderTypes = exports.ChannelFlags = exports.PermissionNames = exports.AllModeratorPermissionNames = exports.AllModeratorPermissions = exports.ModeratorPermissions = exports.AllStagePermissionNames = exports.AllStagePermissions = exports.StagePermissions = exports.AllVoicePermissionNames = exports.AllVoicePermissions = exports.VoicePermissions = exports.AllTextPermissionNames = exports.AllTextPermissions = exports.TextPermissions = exports.AllPermissions = exports.PermissionValueToName = exports.Permissions = exports.IntegrationExpireBehaviors = void 0;
exports.CheckpointVersions = exports.SeparatorSpacingSize = exports.ContentScanMetadataFlags = exports.UnfurledMediaItemFlags = exports.EmbedMediaFlags = exports.EmbedFlags = exports.ApplicationEventWebhookEventTypes = exports.ApplicationEventWebhookStatus = exports.ActivityLocationKind = exports.MemberJoinSourceType = exports.MemberSearchSortType = exports.RoleFlags = exports.ApplicationVerificationState = exports.StoreApplicationState = exports.RPCApplicationState = exports.ApplicationMonetizationEligibilityFlags = exports.ApplicationInteractionsVersion = exports.ApplicationExplicitContentFilterLevel = exports.ApplicationDiscoveryEligibilityFlags = exports.ApplicationDiscoverabilityState = exports.ApplicationMonetizationState = exports.PollLayoutType = exports.SubscriptionStatuses = exports.SKUAccessTypes = exports.EntitlementOwnerTypes = exports.EntitlementTypes = exports.SKUFlags = exports.SKUTypes = exports.AttachmentFlags = exports.ReactionType = exports.InviteFlags = exports.OnboardingModes = exports.AnimationTypes = exports.OnboardingPromptTypes = exports.GuildMemberFlags = exports.RoleConnectionMetadataTypes = exports.ThreadMemberFlags = exports.ActivityFlags = exports.ActivityTypes = exports.HubTypes = exports.VoiceCloseCodes = exports.VoiceOPCodes = exports.GatewayCloseCodes = exports.GatewayOPCodes = exports.PrivilegedIntentMapping = exports.AllIntents = exports.AllPrivilegedIntents = exports.PrivilegedIntents = exports.AllNonPrivilegedIntents = exports.NonPrivilegedIntents = void 0;
exports.JSONErrorCodes = exports.StatusDisplayType = exports.MessageReferenceType = exports.LobbyMemberFlags = exports.ApplicationType = exports.TeamPayoutGateway = exports.TeamPayoutAccountStatus = exports.OverlayMethodFlags = exports.ApprovableConsoleType = exports.TeamMemberRoleTypes = exports.OperatingSystemTypes = exports.PricingLocalizationStrategies = exports.EmbeddedActivityPlatformTypes = exports.EmbeddedActivitySurfaces = exports.EmbeddedActivityReleasePhases = exports.EmbeddedActivityLabelType = exports.EmbeddedActivityOrientationLockStateType = exports.ApplicationInternalGuildRestriction = exports.InviteTargetUsersJobStatus = exports.DisplayNameEffect = exports.DisplayNameFont = exports.CheckpointCharacterWearables = exports.CheckpointCharacterShoes = exports.CheckpointCharacterOutfits = exports.CheckpointCharacterHats = exports.CheckpointCharacterFaces = exports.CheckpointCharacterBases = exports.CheckpointCharacterAuras = exports.CheckpointCardColorPalettes = void 0;
const tslib_1 = require("tslib");
const package_json_1 = tslib_1.__importDefault(require("../package.json"));
exports.GATEWAY_VERSION = 10;
exports.REST_VERSION = 10;
exports.BASE_URL = "https://discord.com";
exports.API_URL = `${exports.BASE_URL}/api/v${exports.REST_VERSION}`;
exports.VERSION = package_json_1.default.version;
exports.USER_AGENT = `Oceanic/${exports.VERSION} (https://github.com/OceanicJS/Oceanic)`;
exports.MEDIA_PROXY_SIZES = [
    16, 20, 22, 24, 28, 32, 40, 44, 48, 56, 60, 64, 80, 96, 100,
    128, 160, 240, 256, 300, 320, 480, 512, 600, 640, 1024, 1280, 1536,
    2048, 3072, 4096,
];
exports.RESTMethods = [
    "GET",
    "POST",
    "PUT",
    "PATCH",
    "DELETE",
];
exports.ImageFormats = [
    "jpg",
    "jpeg",
    "png",
    "webp",
    "gif",
];
var WebhookTypes;
(function (WebhookTypes) {
    /** Incoming webhooks can post messages to channels with a generated token */
    WebhookTypes[WebhookTypes["INCOMING"] = 1] = "INCOMING";
    /** Channel Follower webhooks are internal webhooks used to post new messages into channels */
    WebhookTypes[WebhookTypes["CHANNEL_FOLLOWER"] = 2] = "CHANNEL_FOLLOWER";
    /** Application webhooks are webhooks used with interactions */
    WebhookTypes[WebhookTypes["APPLICATION"] = 3] = "APPLICATION";
})(WebhookTypes || (exports.WebhookTypes = WebhookTypes = {}));
var PremiumTypes;
(function (PremiumTypes) {
    /** No Nitro. Also returned when the OAuth request did not include the approved `identify.premium` scope. */
    PremiumTypes[PremiumTypes["NONE"] = 0] = "NONE";
    /** Nitro Classic */
    PremiumTypes[PremiumTypes["NITRO_CLASSIC"] = 1] = "NITRO_CLASSIC";
    /** Nitro */
    PremiumTypes[PremiumTypes["NITRO"] = 2] = "NITRO";
    /** Nitro Basic */
    PremiumTypes[PremiumTypes["NITRO_BASIC"] = 3] = "NITRO_BASIC";
})(PremiumTypes || (exports.PremiumTypes = PremiumTypes = {}));
// @TODO: bigints?
var UserFlags;
(function (UserFlags) {
    /** Discord Staff */
    UserFlags[UserFlags["STAFF"] = 1] = "STAFF";
    /** Partnered Server Owner */
    UserFlags[UserFlags["PARTNER"] = 2] = "PARTNER";
    /** HypeSquad Events */
    UserFlags[UserFlags["HYPESQUAD"] = 4] = "HYPESQUAD";
    /** Level 1 Discord Bug Hunter */
    UserFlags[UserFlags["BUG_HUNTER_LEVEL_1"] = 8] = "BUG_HUNTER_LEVEL_1";
    /** SMS enabled as a multi-factor authentication backup */
    UserFlags[UserFlags["MFA_SMS"] = 16] = "MFA_SMS";
    /** User has dismissed the current premium (Nitro) promotion */
    UserFlags[UserFlags["PREMIUM_PROMO_DISMISSED"] = 32] = "PREMIUM_PROMO_DISMISSED";
    UserFlags[UserFlags["HYPESQUAD_BRAVERY"] = 64] = "HYPESQUAD_BRAVERY";
    UserFlags[UserFlags["HYPESQUAD_BRILLIANCE"] = 128] = "HYPESQUAD_BRILLIANCE";
    UserFlags[UserFlags["HYPESQUAD_BALANCE"] = 256] = "HYPESQUAD_BALANCE";
    UserFlags[UserFlags["EARLY_SUPPORTER"] = 512] = "EARLY_SUPPORTER";
    UserFlags[UserFlags["PSEUDO_TEAM_USER"] = 1024] = "PSEUDO_TEAM_USER";
    /** User is registered on Discord's HubSpot customer platform, used for official Discord programs (e.g. partner) */
    UserFlags[UserFlags["IS_HUBSPOT_CONTACT"] = 2048] = "IS_HUBSPOT_CONTACT";
    /** @deprecated User is a system user (i.e. official Discord account) */
    UserFlags[UserFlags["SYSTEM"] = 4096] = "SYSTEM";
    /** User has unread urgent system messages; an urgent message is one sent from Trust and Safety */
    UserFlags[UserFlags["HAS_UNREAD_URGENT_MESSAGES"] = 8192] = "HAS_UNREAD_URGENT_MESSAGES";
    /** Level 2 Discord Bug Hunter */
    UserFlags[UserFlags["BUG_HUNTER_LEVEL_2"] = 16384] = "BUG_HUNTER_LEVEL_2";
    /** User is scheduled for deletion for being under the minimum required age */
    UserFlags[UserFlags["UNDERAGE_DELETED"] = 32768] = "UNDERAGE_DELETED";
    /** Verified Bot */
    UserFlags[UserFlags["VERIFIED_BOT"] = 65536] = "VERIFIED_BOT";
    /** Early Verified Bot Developer */
    UserFlags[UserFlags["VERIFIED_DEVELOPER"] = 131072] = "VERIFIED_DEVELOPER";
    /** Moderator Programs Alumni */
    UserFlags[UserFlags["CERTIFIED_MODERATOR"] = 262144] = "CERTIFIED_MODERATOR";
    /** Bot uses only HTTP interactions and is shown in the online member list */
    UserFlags[UserFlags["BOT_HTTP_INTERACTIONS"] = 524288] = "BOT_HTTP_INTERACTIONS";
    /** User is marked as a spammer and has their messages collapsed in the UI */
    UserFlags[UserFlags["SPAMMER"] = 1048576] = "SPAMMER";
    /** @deprecated User has manually disabled premium (Nitro) features */
    UserFlags[UserFlags["DISABLE_PREMIUM"] = 2097152] = "DISABLE_PREMIUM";
    /** @deprecated Active Developer */
    UserFlags[UserFlags["ACTIVE_DEVELOPER"] = 4194304] = "ACTIVE_DEVELOPER";
    /** User is a provisional account used with the social layer integration */
    UserFlags[UserFlags["PROVISIONAL_ACCOUNT"] = 8388608] = "PROVISIONAL_ACCOUNT";
    /** User has their global ratelimit raised to 1,200 requests per second */
    UserFlags[UserFlags["HIGH_GLOBAL_RATE_LIMIT"] = 8589934592] = "HIGH_GLOBAL_RATE_LIMIT";
    /** User's account is deleted */
    UserFlags[UserFlags["DELETED"] = 17179869184] = "DELETED";
    /** User's account is disabled for suspicious activity and must reset their password to regain access */
    UserFlags[UserFlags["DISABLED_SUSPICIOUS_ACTIVITY"] = 34359738368] = "DISABLED_SUSPICIOUS_ACTIVITY";
    /** User deleted their own account */
    UserFlags[UserFlags["SELF_DELETED"] = 68719476736] = "SELF_DELETED";
    /** @deprecated User has a premium (Nitro) custom discriminator */
    UserFlags[UserFlags["PREMIUM_DISCRIMINATOR"] = 137438953472] = "PREMIUM_DISCRIMINATOR";
    /** User has used the desktop client */
    UserFlags[UserFlags["USED_DESKTOP_CLIENT"] = 274877906944] = "USED_DESKTOP_CLIENT";
    /** User has used the web client */
    UserFlags[UserFlags["USED_WEB_CLIENT"] = 549755813888] = "USED_WEB_CLIENT";
    /** User has used the mobile client */
    UserFlags[UserFlags["USED_MOBILE_CLIENT"] = 1099511627776] = "USED_MOBILE_CLIENT";
    /** User's account is disabled */
    UserFlags[UserFlags["DISABLED"] = 2199023255552] = "DISABLED";
    UserFlags[UserFlags["VERIFIED_EMAIL"] = 8796093022208] = "VERIFIED_EMAIL";
    /** User is quarantined and cannot create DMs or accept invites */
    UserFlags[UserFlags["QUARANTINED"] = 17592186044416] = "QUARANTINED";
    /** User is eligible for early access to unique usernames */
    UserFlags[UserFlags["PREMIUM_ELIGIBLE_FOR_UNIQUE_USERNAME"] = 140737488355328] = "PREMIUM_ELIGIBLE_FOR_UNIQUE_USERNAME";
    /** User is a collaborator and is considered staff */
    UserFlags[UserFlags["COLLABORATOR"] = 1125899906842624] = "COLLABORATOR";
    /** User is a restricted collaborator and is considered staff */
    UserFlags[UserFlags["RESTRICTED_COLLABORATOR"] = 2251799813685248] = "RESTRICTED_COLLABORATOR";
})(UserFlags || (exports.UserFlags = UserFlags = {}));
var ApplicationIntegrationTypes;
(function (ApplicationIntegrationTypes) {
    /** Guild installation context */
    ApplicationIntegrationTypes[ApplicationIntegrationTypes["GUILD_INSTALL"] = 0] = "GUILD_INSTALL";
    /** User installation context */
    ApplicationIntegrationTypes[ApplicationIntegrationTypes["USER_INSTALL"] = 1] = "USER_INSTALL";
})(ApplicationIntegrationTypes || (exports.ApplicationIntegrationTypes = ApplicationIntegrationTypes = {}));
var InteractionContextTypes;
(function (InteractionContextTypes) {
    /** The interaction can be triggered within guilds */
    InteractionContextTypes[InteractionContextTypes["GUILD"] = 0] = "GUILD";
    /** The interaction can be triggered within DM channel with the application */
    InteractionContextTypes[InteractionContextTypes["BOT_DM"] = 1] = "BOT_DM";
    /** The interaction can be triggered in all DM and group DMs */
    InteractionContextTypes[InteractionContextTypes["PRIVATE_CHANNEL"] = 2] = "PRIVATE_CHANNEL";
})(InteractionContextTypes || (exports.InteractionContextTypes = InteractionContextTypes = {}));
var ApplicationFlags;
(function (ApplicationFlags) {
    /** Embedded application is released to the public (see also release phases) */
    ApplicationFlags[ApplicationFlags["EMBEDDED_RELEASED"] = 2] = "EMBEDDED_RELEASED";
    /** Application can create managed emoji */
    ApplicationFlags[ApplicationFlags["MANAGED_EMOJI"] = 4] = "MANAGED_EMOJI";
    /** Embedded application can use in-app purchases */
    ApplicationFlags[ApplicationFlags["EMBEDDED_IAP"] = 8] = "EMBEDDED_IAP";
    /** Application can create group DMs without limit */
    ApplicationFlags[ApplicationFlags["GROUP_DM_CREATE"] = 16] = "GROUP_DM_CREATE";
    /** Application can use the `rpc` scope without limitation */
    ApplicationFlags[ApplicationFlags["RPC_PRIVATE_BETA"] = 32] = "RPC_PRIVATE_BETA";
    ApplicationFlags[ApplicationFlags["APPLICATION_AUTO_MODERATION_RULE_CREATE_BADGE"] = 64] = "APPLICATION_AUTO_MODERATION_RULE_CREATE_BADGE";
    /** Application has its game profile page disabled */
    ApplicationFlags[ApplicationFlags["GAME_PROFILE_DISABLED"] = 128] = "GAME_PROFILE_DISABLED";
    /** @deprecated Application can use activity assets */
    ApplicationFlags[ApplicationFlags["ALLOW_ASSETS"] = 256] = "ALLOW_ASSETS";
    /** Application's OAuth2 credentials are considered public and a client secret is not required */
    ApplicationFlags[ApplicationFlags["PUBLIC_OAUTH2_CLIENT"] = 256] = "PUBLIC_OAUTH2_CLIENT";
    /** @deprecated Application can enable spectating activities */
    ApplicationFlags[ApplicationFlags["ALLOW_ACTIVITY_ACTION_SPECTATE"] = 512] = "ALLOW_ACTIVITY_ACTION_SPECTATE";
    /** Embedded application's activity can be launched without a context */
    ApplicationFlags[ApplicationFlags["CONTEXTLESS_ACTIVITY"] = 512] = "CONTEXTLESS_ACTIVITY";
    /** @deprecated Application can enable activity join requests */
    ApplicationFlags[ApplicationFlags["ALLOW_ACTIVITY_ACTION_JOIN_REQUEST"] = 1024] = "ALLOW_ACTIVITY_ACTION_JOIN_REQUEST";
    /** Application has limited access to the social layer SDK */
    ApplicationFlags[ApplicationFlags["SOCIAL_LAYER_INTEGRATION_LIMITED"] = 1024] = "SOCIAL_LAYER_INTEGRATION_LIMITED";
    /** Application is trialing cloud gaming features */
    ApplicationFlags[ApplicationFlags["CLOUD_GAMING_DEMO"] = 2048] = "CLOUD_GAMING_DEMO";
    /** Intent required for bots in 100 or more guilds to receive Presence Update Gateway events */
    ApplicationFlags[ApplicationFlags["GATEWAY_PRESENCE"] = 4096] = "GATEWAY_PRESENCE";
    /** Intent required for bots in under 100 guilds to receive Presence Update Gateway events */
    ApplicationFlags[ApplicationFlags["GATEWAY_PRESENCE_LIMITED"] = 8192] = "GATEWAY_PRESENCE_LIMITED";
    /** Intent required for bots in 100 or more guilds to receive guild member-related events like Guild Member Add */
    ApplicationFlags[ApplicationFlags["GATEWAY_GUILD_MEMBERS"] = 16384] = "GATEWAY_GUILD_MEMBERS";
    /** Intent required for bots in under 100 guilds to receive guild member-related events like Guild Member Add */
    ApplicationFlags[ApplicationFlags["GATEWAY_GUILD_MEMBERS_LIMITED"] = 32768] = "GATEWAY_GUILD_MEMBERS_LIMITED";
    /** Indicates unusual growth of an application that prevents verification */
    ApplicationFlags[ApplicationFlags["VERIFICATION_PENDING_GUILD_LIMIT"] = 65536] = "VERIFICATION_PENDING_GUILD_LIMIT";
    /** Application can be embedded within the Discord client */
    ApplicationFlags[ApplicationFlags["EMBEDDED"] = 131072] = "EMBEDDED";
    /** Intent required for bots in 100 or more guilds to receive message content */
    ApplicationFlags[ApplicationFlags["GATEWAY_MESSAGE_CONTENT"] = 262144] = "GATEWAY_MESSAGE_CONTENT";
    /** Intent required for bots in under 100 guilds to receive message content */
    ApplicationFlags[ApplicationFlags["GATEWAY_MESSAGE_CONTENT_LIMITED"] = 524288] = "GATEWAY_MESSAGE_CONTENT_LIMITED";
    /** Embedded application is created by Discord */
    ApplicationFlags[ApplicationFlags["EMBEDDED_FIRST_PARTY"] = 1048576] = "EMBEDDED_FIRST_PARTY";
    ApplicationFlags[ApplicationFlags["APPLICATION_COMMAND_MIGRATED"] = 2097152] = "APPLICATION_COMMAND_MIGRATED";
    /** Application has registered global application commands */
    ApplicationFlags[ApplicationFlags["APPLICATION_COMMAND_BADGE"] = 8388608] = "APPLICATION_COMMAND_BADGE";
    /** Application has had at least one global application command used in the last 30 days */
    ApplicationFlags[ApplicationFlags["ACTIVE"] = 16777216] = "ACTIVE";
    /** Application has not had any global application commands used in the last 30 days and has lost the `ACTIVE` flag */
    ApplicationFlags[ApplicationFlags["ACTIVE_GRACE_PERIOD"] = 33554432] = "ACTIVE_GRACE_PERIOD";
    /** Application can use IFrames within modals */
    ApplicationFlags[ApplicationFlags["IFRAME_MODAL"] = 67108864] = "IFRAME_MODAL";
    /** Application can use the social layer SDK */
    ApplicationFlags[ApplicationFlags["SOCIAL_LAYER_INTEGRATION"] = 134217728] = "SOCIAL_LAYER_INTEGRATION";
    /** Application is promoted by Discord in the application directory */
    ApplicationFlags[ApplicationFlags["PROMOTED"] = 268435456] = "PROMOTED";
    /** Application is a Discord partner */
    ApplicationFlags[ApplicationFlags["PARTNER"] = 536870912] = "PARTNER";
    /** Application is a parent of a child application */
    ApplicationFlags[ApplicationFlags["PARENT"] = 8589934592] = "PARENT";
    /** Application cannot access relationship information */
    ApplicationFlags[ApplicationFlags["DISABLE_RELATIONSHIP_ACCESS"] = 17179869184] = "DISABLE_RELATIONSHIP_ACCESS";
})(ApplicationFlags || (exports.ApplicationFlags = ApplicationFlags = {}));
exports.GuildFeatures = [
    "ACTIVITIES_ALPHA",
    "ACTIVITIES_EMPLOYEE",
    "ACTIVITIES_INTERNAL_DEV",
    "ANIMATED_BANNER",
    "ANIMATED_ICON",
    "APPLICATION_COMMAND_PERMISSIONS_V2",
    "AUTO_MODERATION",
    "AUTOMOD_TRIGGER_USER_PROFILE",
    "BANNER",
    "BOT_DEVELOPER_EARLY_ACCESS",
    "BURST_REACTIONS",
    "CHANNEL_HIGHLIGHTS_DISABLED",
    "CHANNEL_HIGHLIGHTS",
    "CHANNEL_ICON_EMOJIS_GENERATED",
    "CLYDE_DISABLED",
    "CLYDE_ENABLED",
    "CLYDE_EXPERIMENT_ENABLED",
    "COMMERCE",
    "COMMUNITY_CANARY",
    "COMMUNITY_EXP_LARGE_GATED",
    "COMMUNITY_EXP_LARGE_UNGATED",
    "COMMUNITY_EXP_MEDIUM",
    "COMMUNITY",
    "CREATOR_ACCEPTED_NEW_TERMS",
    "CREATOR_MONETIZABLE_DISABLED",
    "CREATOR_MONETIZABLE_PENDING_NEW_OWNER_ONBOARDING",
    "CREATOR_MONETIZABLE_PROVISIONAL",
    "CREATOR_MONETIZABLE_RESTRICTED",
    "CREATOR_MONETIZABLE_WHITEGLOVE",
    "CREATOR_MONETIZABLE",
    "CREATOR_STORE_PAGE",
    "DEVELOPER_SUPPORT_SERVER",
    "DISCOVERABLE_DISABLED",
    "DISCOVERABLE",
    "ENABLED_DISCOVERABLE_BEFORE",
    "ENABLED_MODERATION_EXPERIENCE_FOR_NON_COMMUNITY",
    "ENHANCED_ROLE_COLORS",
    "EXPOSED_TO_ACTIVITIES_WTP_EXPERIMENT",
    "FEATURABLE",
    "GUESTS_ENABLED",
    "GUILD_HOME_DEPRECATION_OVERRIDE",
    "GUILD_HOME_OVERRIDE",
    "GUILD_HOME_TEST",
    "GUILD_ONBOARDING_EVER_ENABLED",
    "GUILD_ONBOARDING_HAS_PROMPTS",
    "GUILD_ONBOARDING",
    "GUILD_ROLE_SUBSCRIPTION_TIER_TEMPLATE",
    "GUILD_SERVER_GUIDE",
    "GUILD_WEB_PAGE_VANITY_URL",
    "HAD_EARLY_ACTIVITIES_ACCESS",
    "HAS_DIRECTORY_ENTRY",
    "HUB",
    "INCREASED_THREAD_LIMIT",
    "INTERNAL_EMPLOYEE_ONLY",
    "INVITE_SPLASH",
    "INVITES_DISABLED",
    "LINKED_TO_HUB",
    "MARKETPLACES_CONNECTION_ROLES",
    "MEMBER_PROFILES",
    "MEMBER_SAFETY_PAGE_ROLLOUT",
    "MEMBER_VERIFICATION_GATE_ENABLED",
    "MONETIZATION_ENABLED",
    "MORE_EMOJI",
    "MORE_EMOJIS",
    "MORE_SOUNDBOARD",
    "MORE_STICKERS",
    "NEW_THREAD_PERMISSIONS",
    "NEWS",
    "NON_COMMUNITY_RAID_ALERTS",
    "PARTNERED",
    "PREVIEW_ENABLED",
    "PREVIOUSLY_DISCOVERABLE",
    "PRIVATE_THREADS",
    "PRODUCTS_AVAILABLE_FOR_PURCHASE",
    "PRUNE_REQUIRES_ADMIN",
    "RAID_ALERTS_DISABLED",
    "RAID_ALERTS_ENABLED",
    "ROLE_ICONS",
    "ROLE_SUBSCRIPTIONS_AVAILABLE_FOR_PURCHASE",
    "ROLE_SUBSCRIPTIONS_ENABLED",
    "SEVEN_DAY_THREAD_ARCHIVE",
    "SHARD",
    "SOUNDBOARD",
    "SUMMARIES_DISABLED_BY_USER",
    "SUMMARIES_ENABLED_BY_USER",
    "SUMMARIES_ENABLED_GA",
    "SUMMARIES_ENABLED",
    "SUMMARIES_OPT_OUT_EXPERIENCE",
    "SUMMARIES_PAUSED",
    "TEXT_IN_STAGE_ENABLED",
    "TEXT_IN_VOICE_ENABLED",
    "THREADS_ENABLED_TESTING",
    "THREADS_ENABLED",
    "THREE_DAY_THREAD_ARCHIVE",
    "TICKETED_EVENTS_ENABLED",
    "VANITY_URL",
    "VERIFIED",
    "VIP_REGIONS",
    "VOICE_IN_THREADS",
    "WELCOME_SCREEN_ENABLED",
];
var DefaultMessageNotificationLevels;
(function (DefaultMessageNotificationLevels) {
    /** Receive notifications for all messages */
    DefaultMessageNotificationLevels[DefaultMessageNotificationLevels["ALL_MESSAGES"] = 0] = "ALL_MESSAGES";
    /** Receive notifications only for messages that @mention you */
    DefaultMessageNotificationLevels[DefaultMessageNotificationLevels["ONLY_MENTIONS"] = 1] = "ONLY_MENTIONS";
    /** Don't receive notifications */
    DefaultMessageNotificationLevels[DefaultMessageNotificationLevels["NO_MESSAGES"] = 2] = "NO_MESSAGES";
    DefaultMessageNotificationLevels[DefaultMessageNotificationLevels["NULL"] = 3] = "NULL";
})(DefaultMessageNotificationLevels || (exports.DefaultMessageNotificationLevels = DefaultMessageNotificationLevels = {}));
var ExplicitContentFilterLevels;
(function (ExplicitContentFilterLevels) {
    /** Media content will not be scanned */
    ExplicitContentFilterLevels[ExplicitContentFilterLevels["DISABLED"] = 0] = "DISABLED";
    /** Media content sent by members without roles will be scanned */
    ExplicitContentFilterLevels[ExplicitContentFilterLevels["MEMBERS_WITHOUT_ROLES"] = 1] = "MEMBERS_WITHOUT_ROLES";
    /** Media content sent by all members will be scanned */
    ExplicitContentFilterLevels[ExplicitContentFilterLevels["ALL_MEMBERS"] = 2] = "ALL_MEMBERS";
})(ExplicitContentFilterLevels || (exports.ExplicitContentFilterLevels = ExplicitContentFilterLevels = {}));
var MFALevels;
(function (MFALevels) {
    /** Guild has no MFA requirement for moderation actions */
    MFALevels[MFALevels["NONE"] = 0] = "NONE";
    /** Guild has a MFA requirement for moderation actions */
    MFALevels[MFALevels["ELEVATED"] = 1] = "ELEVATED";
})(MFALevels || (exports.MFALevels = MFALevels = {}));
var VerificationLevels;
(function (VerificationLevels) {
    /** Unrestricted */
    VerificationLevels[VerificationLevels["NONE"] = 0] = "NONE";
    /** Must have a verified email on file */
    VerificationLevels[VerificationLevels["LOW"] = 1] = "LOW";
    /** Must be registered on Discord for longer than 5 minutes */
    VerificationLevels[VerificationLevels["MEDIUM"] = 2] = "MEDIUM";
    /** Must be a member of the server for longer than 10 minutes */
    VerificationLevels[VerificationLevels["HIGH"] = 3] = "HIGH";
    /** Must have a verified phone number on file */
    VerificationLevels[VerificationLevels["VERY_HIGH"] = 4] = "VERY_HIGH";
})(VerificationLevels || (exports.VerificationLevels = VerificationLevels = {}));
var GuildNSFWLevels;
(function (GuildNSFWLevels) {
    /** Guild is not yet rated by Discord */
    GuildNSFWLevels[GuildNSFWLevels["DEFAULT"] = 0] = "DEFAULT";
    /** Guild has mature content only suitable for users over 18 */
    GuildNSFWLevels[GuildNSFWLevels["EXPLICIT"] = 1] = "EXPLICIT";
    /** Guild is safe for work */
    GuildNSFWLevels[GuildNSFWLevels["SAFE"] = 2] = "SAFE";
    /** Guild has mildly mature content that may not be suitable for users under 18 */
    GuildNSFWLevels[GuildNSFWLevels["AGE_RESTRICTED"] = 3] = "AGE_RESTRICTED";
})(GuildNSFWLevels || (exports.GuildNSFWLevels = GuildNSFWLevels = {}));
var PremiumTiers;
(function (PremiumTiers) {
    /** Guild has not unlocked any Server Boost perks */
    PremiumTiers[PremiumTiers["NONE"] = 0] = "NONE";
    /** Guild has unlocked Server Boost level 1 perks */
    PremiumTiers[PremiumTiers["TIER_1"] = 1] = "TIER_1";
    /** Guild has unlocked Server Boost level 2 perks */
    PremiumTiers[PremiumTiers["TIER_2"] = 2] = "TIER_2";
    /** Guild has unlocked Server Boost level 3 perks */
    PremiumTiers[PremiumTiers["TIER_3"] = 3] = "TIER_3";
})(PremiumTiers || (exports.PremiumTiers = PremiumTiers = {}));
var SystemChannelFlags;
(function (SystemChannelFlags) {
    /** Suppress member join notifications */
    SystemChannelFlags[SystemChannelFlags["SUPPRESS_JOIN_NOTIFICATIONS"] = 1] = "SUPPRESS_JOIN_NOTIFICATIONS";
    /** Suppress premium subscription (boost) notifications */
    SystemChannelFlags[SystemChannelFlags["SUPPRESS_PREMIUM_SUBSCRIPTIONS"] = 2] = "SUPPRESS_PREMIUM_SUBSCRIPTIONS";
    /** Suppress guild setup tips */
    SystemChannelFlags[SystemChannelFlags["SUPPRESS_GUILD_REMINDER_NOTIFICATIONS"] = 4] = "SUPPRESS_GUILD_REMINDER_NOTIFICATIONS";
    /** Hide member join sticker reply buttons */
    SystemChannelFlags[SystemChannelFlags["SUPPRESS_JOIN_NOTIFICATION_REPLIES"] = 8] = "SUPPRESS_JOIN_NOTIFICATION_REPLIES";
    /** Suppress role subscription purchase and renewal notifications */
    SystemChannelFlags[SystemChannelFlags["SUPPRESS_ROLE_SUBSCRIPTION_PURCHASE_NOTIFICATIONS"] = 16] = "SUPPRESS_ROLE_SUBSCRIPTION_PURCHASE_NOTIFICATIONS";
    /** Hide role subscription sticker reply buttons */
    SystemChannelFlags[SystemChannelFlags["SUPPRESS_ROLE_SUBSCRIPTION_PURCHASE_NOTIFICATION_REPLIES"] = 32] = "SUPPRESS_ROLE_SUBSCRIPTION_PURCHASE_NOTIFICATION_REPLIES";
    /** Suppress dead chat channel prompts */
    SystemChannelFlags[SystemChannelFlags["SUPPRESS_CHANNEL_PROMPT_DEADCHAT"] = 128] = "SUPPRESS_CHANNEL_PROMPT_DEADCHAT";
})(SystemChannelFlags || (exports.SystemChannelFlags = SystemChannelFlags = {}));
var StickerTypes;
(function (StickerTypes) {
    /** An official sticker in a current or legacy purchasable pack */
    StickerTypes[StickerTypes["STANDARD"] = 1] = "STANDARD";
    /** A sticker uploaded to a guild for the guild's members */
    StickerTypes[StickerTypes["GUILD"] = 2] = "GUILD";
})(StickerTypes || (exports.StickerTypes = StickerTypes = {}));
var StickerFormatTypes;
(function (StickerFormatTypes) {
    /** A PNG image */
    StickerFormatTypes[StickerFormatTypes["PNG"] = 1] = "PNG";
    /** An animated PNG image, using the APNG format */
    StickerFormatTypes[StickerFormatTypes["APNG"] = 2] = "APNG";
    /** A lottie animation; requires the `VERIFIED` and/or `PARTNERED` guild feature */
    StickerFormatTypes[StickerFormatTypes["LOTTIE"] = 3] = "LOTTIE";
    /** An animated GIF image */
    StickerFormatTypes[StickerFormatTypes["GIF"] = 4] = "GIF";
})(StickerFormatTypes || (exports.StickerFormatTypes = StickerFormatTypes = {}));
var ChannelTypes;
(function (ChannelTypes) {
    /** A text channel within a guild */
    ChannelTypes[ChannelTypes["GUILD_TEXT"] = 0] = "GUILD_TEXT";
    /** A private channel between two users */
    ChannelTypes[ChannelTypes["DM"] = 1] = "DM";
    /** A voice channel within a guild */
    ChannelTypes[ChannelTypes["GUILD_VOICE"] = 2] = "GUILD_VOICE";
    /** A private channel between multiple users */
    ChannelTypes[ChannelTypes["GROUP_DM"] = 3] = "GROUP_DM";
    /** An organizational category that contains up to 50 channels */
    ChannelTypes[ChannelTypes["GUILD_CATEGORY"] = 4] = "GUILD_CATEGORY";
    /** Almost identical to `GUILD_TEXT`, a channel that users can follow and crosspost into their own guild */
    ChannelTypes[ChannelTypes["GUILD_ANNOUNCEMENT"] = 5] = "GUILD_ANNOUNCEMENT";
    /** @deprecated A channel in which developers can showcase their SKUs */
    ChannelTypes[ChannelTypes["GUILD_STORE"] = 6] = "GUILD_STORE";
    /** @deprecated A channel where users can match up for various games */
    ChannelTypes[ChannelTypes["GUILD_LFG"] = 7] = "GUILD_LFG";
    /** @deprecated A private channel between multiple users for a group within an LFG channel */
    ChannelTypes[ChannelTypes["LFG_GROUP_DM"] = 8] = "LFG_GROUP_DM";
    /** @deprecated The first iteration of the threads feature, never widely used */
    ChannelTypes[ChannelTypes["THREAD_ALPHA"] = 9] = "THREAD_ALPHA";
    /** A temporary sub-channel within a `GUILD_NEWS` channel */
    ChannelTypes[ChannelTypes["ANNOUNCEMENT_THREAD"] = 10] = "ANNOUNCEMENT_THREAD";
    /** a temporary sub-channel within a `GUILD_TEXT`, `GUILD_FORUM`, or `GUILD_MEDIA` channel */
    ChannelTypes[ChannelTypes["PUBLIC_THREAD"] = 11] = "PUBLIC_THREAD";
    /** a temporary sub-channel within a `GUILD_TEXT` channel that is only viewable by those invited and those with the `MANAGE_THREADS` permission */
    ChannelTypes[ChannelTypes["PRIVATE_THREAD"] = 12] = "PRIVATE_THREAD";
    /** A voice channel for hosting events with an audience in a guild */
    ChannelTypes[ChannelTypes["GUILD_STAGE_VOICE"] = 13] = "GUILD_STAGE_VOICE";
    /** The main channel in a hub containing the listed guilds */
    ChannelTypes[ChannelTypes["GUILD_DIRECTORY"] = 14] = "GUILD_DIRECTORY";
    /** A channel that can only contain threads */
    ChannelTypes[ChannelTypes["GUILD_FORUM"] = 15] = "GUILD_FORUM";
    /** A channel that can only contain threads in a gallery view */
    ChannelTypes[ChannelTypes["GUILD_MEDIA"] = 16] = "GUILD_MEDIA";
    /** A game lobby channel */
    ChannelTypes[ChannelTypes["LOBBY"] = 17] = "LOBBY";
    /** A private channel created by the social layer SDK */
    ChannelTypes[ChannelTypes["EPHEMERAL_DM"] = 18] = "EPHEMERAL_DM";
    /** Undocumented. A hidden `server-hub` channel Discord has been adding to guilds since November 2026 */
    ChannelTypes[ChannelTypes["GUILD_SERVER_HUB"] = 20] = "GUILD_SERVER_HUB";
})(ChannelTypes || (exports.ChannelTypes = ChannelTypes = {}));
function exclude(original, excludeTypes) {
    return original.filter((value) => !excludeTypes.includes(value));
}
exports.AnyChannelTypes = Object.values(ChannelTypes).filter(v => typeof v === "number");
exports.NotImplementedChannelTypes = [ChannelTypes.GUILD_STORE, ChannelTypes.GUILD_LFG, ChannelTypes.LFG_GROUP_DM, ChannelTypes.THREAD_ALPHA, ChannelTypes.GUILD_DIRECTORY, ChannelTypes.LOBBY, ChannelTypes.EPHEMERAL_DM];
exports.ImplementedChannelTypes = exclude(exports.AnyChannelTypes, exports.NotImplementedChannelTypes);
exports.GuildChannelTypes = [ChannelTypes.GUILD_TEXT, ChannelTypes.GUILD_VOICE, ChannelTypes.GUILD_CATEGORY, ChannelTypes.GUILD_ANNOUNCEMENT, ChannelTypes.ANNOUNCEMENT_THREAD, ChannelTypes.PUBLIC_THREAD, ChannelTypes.PRIVATE_THREAD, ChannelTypes.GUILD_STAGE_VOICE, ChannelTypes.GUILD_DIRECTORY, ChannelTypes.GUILD_FORUM, ChannelTypes.GUILD_MEDIA, ChannelTypes.GUILD_SERVER_HUB];
exports.ThreadChannelTypes = [ChannelTypes.ANNOUNCEMENT_THREAD, ChannelTypes.PUBLIC_THREAD, ChannelTypes.PRIVATE_THREAD];
exports.GuildChannelsWithoutThreadsTypes = exclude(exports.GuildChannelTypes, exports.ThreadChannelTypes);
exports.PrivateChannelTypes = [ChannelTypes.DM, ChannelTypes.GROUP_DM];
exports.EditableChannelTypes = exclude([ChannelTypes.GROUP_DM, ...exports.GuildChannelTypes], exports.NotImplementedChannelTypes);
exports.TextableChannelTypes = exclude([ChannelTypes.DM, ...exports.GuildChannelTypes], [...exports.NotImplementedChannelTypes, ChannelTypes.GUILD_CATEGORY, ChannelTypes.GUILD_FORUM, ChannelTypes.GUILD_MEDIA, ChannelTypes.GUILD_SERVER_HUB]);
exports.TextableGuildChannelTypes = exclude(exports.TextableChannelTypes, [ChannelTypes.DM]);
exports.TextableChannelsWithoutThreadsTypes = exclude(exports.TextableChannelTypes, exports.ThreadChannelTypes);
exports.TextableGuildChannelsWithoutThreadsTypes = exclude(exports.TextableGuildChannelTypes, exports.ThreadChannelTypes);
exports.VoiceChannelTypes = [ChannelTypes.GUILD_VOICE, ChannelTypes.GUILD_STAGE_VOICE];
exports.GuildInviteChannelTypes = [ChannelTypes.GUILD_TEXT, ChannelTypes.GUILD_ANNOUNCEMENT, ...exports.VoiceChannelTypes, ChannelTypes.GUILD_FORUM, ChannelTypes.GUILD_MEDIA];
exports.DMInviteChannelTypes = [ChannelTypes.GROUP_DM];
exports.InviteChannelTypes = [...exports.GuildInviteChannelTypes, ...exports.DMInviteChannelTypes];
exports.InteractionChannelTypes = [...exports.TextableChannelTypes, ChannelTypes.GROUP_DM];
exports.ThreadOnlyChannelTypes = [ChannelTypes.GUILD_FORUM, ChannelTypes.GUILD_MEDIA];
/* eslint-enable @typescript-eslint/member-ordering */
var OverwriteTypes;
(function (OverwriteTypes) {
    OverwriteTypes[OverwriteTypes["ROLE"] = 0] = "ROLE";
    OverwriteTypes[OverwriteTypes["MEMBER"] = 1] = "MEMBER";
})(OverwriteTypes || (exports.OverwriteTypes = OverwriteTypes = {}));
var VideoQualityModes;
(function (VideoQualityModes) {
    /** Discord chooses the quality for optimal performance */
    VideoQualityModes[VideoQualityModes["AUTO"] = 1] = "AUTO";
    /** 720p quality */
    VideoQualityModes[VideoQualityModes["FULL"] = 2] = "FULL";
})(VideoQualityModes || (exports.VideoQualityModes = VideoQualityModes = {}));
exports.ThreadAutoArchiveDurations = [
    60,
    1440,
    4320,
    10080,
];
var ConnectionVisibilityTypes;
(function (ConnectionVisibilityTypes) {
    /** Connection is not visible. */
    ConnectionVisibilityTypes[ConnectionVisibilityTypes["NONE"] = 0] = "NONE";
    /** Connection is visible to everyone. */
    ConnectionVisibilityTypes[ConnectionVisibilityTypes["EVERYONE"] = 1] = "EVERYONE";
})(ConnectionVisibilityTypes || (exports.ConnectionVisibilityTypes = ConnectionVisibilityTypes = {}));
exports.ConnectionServices = [
    "battlenet",
    "bluesky",
    "crunchyroll",
    "domain",
    "ebay",
    "epicgames",
    "facebook",
    "github",
    "instagram",
    "leagueoflegends",
    "mastodon",
    "paypal",
    "playstation",
    "reddit",
    "riotgames",
    "skype",
    "spotify",
    "steam",
    "tiktok",
    "twitch",
    "twitter_legacy",
    "twitter",
    "xbox",
    "youtube",
];
exports.IntegrationTypes = [
    "twitch",
    "youtube",
    "discord",
    "guild_subscription",
];
var IntegrationExpireBehaviors;
(function (IntegrationExpireBehaviors) {
    /** Remove the integration role when a subscription lapses. */
    IntegrationExpireBehaviors[IntegrationExpireBehaviors["REMOVE_ROLE"] = 0] = "REMOVE_ROLE";
    /** Kick the member when a subscription lapses. */
    IntegrationExpireBehaviors[IntegrationExpireBehaviors["KICK"] = 1] = "KICK";
})(IntegrationExpireBehaviors || (exports.IntegrationExpireBehaviors = IntegrationExpireBehaviors = {}));
// values won't be statically typed if we use bit shifting, and enums can't use bigints
// eslint-disable-next-line @typescript-eslint/no-namespace
var Permissions;
(function (Permissions) {
    Permissions.CREATE_INSTANT_INVITE = 1n; // 1 << 0
    Permissions.KICK_MEMBERS = 2n; // 1 << 1
    Permissions.BAN_MEMBERS = 4n; // 1 << 2
    Permissions.ADMINISTRATOR = 8n; // 1 << 3
    Permissions.MANAGE_CHANNELS = 16n; // 1 << 4
    Permissions.MANAGE_GUILD = 32n; // 1 << 5
    Permissions.ADD_REACTIONS = 64n; // 1 << 6
    Permissions.VIEW_AUDIT_LOG = 128n; // 1 << 7
    Permissions.PRIORITY_SPEAKER = 256n; // 1 << 8
    Permissions.STREAM = 512n; // 1 << 9
    Permissions.VIEW_CHANNEL = 1024n; // 1 << 10
    Permissions.SEND_MESSAGES = 2048n; // 1 << 11
    Permissions.SEND_TTS_MESSAGES = 4096n; // 1 << 12
    Permissions.MANAGE_MESSAGES = 8192n; // 1 << 13
    Permissions.EMBED_LINKS = 16384n; // 1 << 14
    Permissions.ATTACH_FILES = 32768n; // 1 << 15
    Permissions.READ_MESSAGE_HISTORY = 65536n; // 1 << 16
    Permissions.MENTION_EVERYONE = 131072n; // 1 << 17
    Permissions.USE_EXTERNAL_EMOJIS = 262144n; // 1 << 18
    Permissions.VIEW_GUILD_INSIGHTS = 524288n; // 1 << 19
    Permissions.CONNECT = 1048576n; // 1 << 20
    Permissions.SPEAK = 2097152n; // 1 << 21
    Permissions.MUTE_MEMBERS = 4194304n; // 1 << 22
    Permissions.DEAFEN_MEMBERS = 8388608n; // 1 << 23
    Permissions.MOVE_MEMBERS = 16777216n; // 1 << 24
    Permissions.USE_VAD = 33554432n; // 1 << 25
    Permissions.CHANGE_NICKNAME = 67108864n; // 1 << 26
    Permissions.MANAGE_NICKNAMES = 134217728n; // 1 << 27
    Permissions.MANAGE_ROLES = 268435456n; // 1 << 28
    Permissions.MANAGE_WEBHOOKS = 536870912n; // 1 << 29
    Permissions.MANAGE_GUILD_EXPRESSIONS = 1073741824n; // 1 << 30
    Permissions.USE_APPLICATION_COMMANDS = 2147483648n; // 1 << 31
    Permissions.REQUEST_TO_SPEAK = 4294967296n; // 1 << 32
    Permissions.MANAGE_EVENTS = 8589934592n; // 1 << 33
    Permissions.MANAGE_THREADS = 17179869184n; // 1 << 34
    Permissions.CREATE_PUBLIC_THREADS = 34359738368n; // 1 << 35
    Permissions.CREATE_PRIVATE_THREADS = 68719476736n; // 1 << 36
    Permissions.USE_EXTERNAL_STICKERS = 137438953472n; // 1 << 37
    Permissions.SEND_MESSAGES_IN_THREADS = 274877906944n; // 1 << 38
    Permissions.USE_EMBEDDED_ACTIVITIES = 549755813888n; // 1 << 39
    Permissions.MODERATE_MEMBERS = 1099511627776n; // 1 << 40
    Permissions.VIEW_CREATOR_MONETIZATION_ANALYTICS = 2199023255552n; // 1 << 41
    Permissions.USE_SOUNDBOARD = 4398046511104n; // 1 << 42
    Permissions.CREATE_GUILD_EXPRESSIONS = 8796093022208n; // 1 << 43
    Permissions.CREATE_EVENTS = 17592186044416n; // 1 << 44
    Permissions.USE_EXTERNAL_SOUNDS = 35184372088832n; // 1 << 45
    Permissions.SEND_VOICE_MESSAGES = 70368744177664n; // 1 << 46
    /** @deprecated Allows members to interact with the Clyde AI integration. */
    Permissions.USE_CLYDE_AI = 140737488355328n; // 1 << 47
    Permissions.SET_VOICE_CHANNEL_STATUS = 281474976710656n; // 1 << 48
    Permissions.SEND_POLLS = 562949953421312n; // 1 << 49
    Permissions.USE_EXTERNAL_APPS = 1125899906842624n; // 1 << 50
    Permissions.PIN_MESSAGES = 2251799813685248n; // 1 << 51
    Permissions.BYPASS_SLOWMODE = 4503599627370496n; // 1 << 52
    /** Allows members to mark messages as official in verified guilds */
    Permissions.MANAGE_OFFICIAL_MESSAGES = 9007199254740992n; // 1 << 53
})(Permissions || (exports.Permissions = Permissions = {}));
// bigints can't be used as object keys, so we need to convert them to strings
exports.PermissionValueToName = Object.fromEntries(Object.entries(Permissions).map(([k, v]) => [String(v), k]));
exports.AllPermissions = Object.values(Permissions).reduce((a, b) => a | b, 0n);
exports.TextPermissions = [
    Permissions.CREATE_INSTANT_INVITE,
    Permissions.MANAGE_CHANNELS,
    Permissions.ADD_REACTIONS,
    Permissions.VIEW_CHANNEL,
    Permissions.SEND_MESSAGES,
    Permissions.SEND_TTS_MESSAGES,
    Permissions.MANAGE_MESSAGES,
    Permissions.EMBED_LINKS,
    Permissions.ATTACH_FILES,
    Permissions.READ_MESSAGE_HISTORY,
    Permissions.MENTION_EVERYONE,
    Permissions.USE_EXTERNAL_EMOJIS,
    Permissions.MANAGE_ROLES,
    Permissions.MANAGE_WEBHOOKS,
    Permissions.USE_APPLICATION_COMMANDS,
    Permissions.MANAGE_THREADS,
    Permissions.CREATE_PUBLIC_THREADS,
    Permissions.CREATE_PRIVATE_THREADS,
    Permissions.USE_EXTERNAL_STICKERS,
    Permissions.SEND_MESSAGES_IN_THREADS,
    Permissions.SEND_VOICE_MESSAGES,
    Permissions.USE_CLYDE_AI,
    Permissions.SEND_POLLS,
    Permissions.USE_EXTERNAL_APPS,
    Permissions.PIN_MESSAGES,
    Permissions.BYPASS_SLOWMODE,
];
exports.AllTextPermissions = exports.TextPermissions.reduce((all, p) => all | p, 0n);
exports.AllTextPermissionNames = exports.TextPermissions.map(p => exports.PermissionValueToName[String(p)]);
exports.VoicePermissions = [
    Permissions.CREATE_INSTANT_INVITE,
    Permissions.MANAGE_CHANNELS,
    Permissions.ADD_REACTIONS,
    Permissions.PRIORITY_SPEAKER,
    Permissions.STREAM,
    Permissions.VIEW_CHANNEL,
    Permissions.SEND_MESSAGES,
    Permissions.SEND_TTS_MESSAGES,
    Permissions.MANAGE_MESSAGES,
    Permissions.EMBED_LINKS,
    Permissions.ATTACH_FILES,
    Permissions.READ_MESSAGE_HISTORY,
    Permissions.MENTION_EVERYONE,
    Permissions.USE_EXTERNAL_EMOJIS,
    Permissions.CONNECT,
    Permissions.SPEAK,
    Permissions.MUTE_MEMBERS,
    Permissions.DEAFEN_MEMBERS,
    Permissions.MOVE_MEMBERS,
    Permissions.USE_VAD,
    Permissions.MANAGE_ROLES,
    Permissions.MANAGE_WEBHOOKS,
    Permissions.USE_APPLICATION_COMMANDS,
    Permissions.MANAGE_EVENTS,
    Permissions.USE_EXTERNAL_STICKERS,
    Permissions.USE_EMBEDDED_ACTIVITIES,
    Permissions.USE_SOUNDBOARD,
    Permissions.USE_EXTERNAL_SOUNDS,
    Permissions.SEND_VOICE_MESSAGES,
    Permissions.USE_CLYDE_AI,
    Permissions.SET_VOICE_CHANNEL_STATUS,
    Permissions.SEND_POLLS,
    Permissions.USE_EXTERNAL_APPS,
    Permissions.BYPASS_SLOWMODE,
];
exports.AllVoicePermissions = exports.VoicePermissions.reduce((all, p) => all | p, 0n);
exports.AllVoicePermissionNames = exports.VoicePermissions.map(p => exports.PermissionValueToName[String(p)]);
exports.StagePermissions = [
    Permissions.CREATE_INSTANT_INVITE,
    Permissions.MANAGE_CHANNELS,
    Permissions.ADD_REACTIONS,
    Permissions.STREAM,
    Permissions.VIEW_CHANNEL,
    Permissions.SEND_MESSAGES,
    Permissions.SEND_TTS_MESSAGES,
    Permissions.MANAGE_MESSAGES,
    Permissions.EMBED_LINKS,
    Permissions.ATTACH_FILES,
    Permissions.READ_MESSAGE_HISTORY,
    Permissions.MENTION_EVERYONE,
    Permissions.USE_EXTERNAL_EMOJIS,
    Permissions.CONNECT,
    Permissions.MUTE_MEMBERS,
    Permissions.MOVE_MEMBERS,
    Permissions.MANAGE_ROLES,
    Permissions.MANAGE_WEBHOOKS,
    Permissions.USE_APPLICATION_COMMANDS,
    Permissions.REQUEST_TO_SPEAK,
    Permissions.MANAGE_EVENTS,
    Permissions.USE_EXTERNAL_STICKERS,
    Permissions.SEND_VOICE_MESSAGES,
    Permissions.USE_CLYDE_AI,
    Permissions.SEND_POLLS,
    Permissions.USE_EXTERNAL_APPS,
    Permissions.BYPASS_SLOWMODE,
];
exports.AllStagePermissions = exports.StagePermissions.reduce((all, p) => all | p, 0n);
exports.AllStagePermissionNames = exports.StagePermissions.map(p => exports.PermissionValueToName[String(p)]);
/** These permissions require the bot owner's account to have 2FA enabled in guilds where 2FA is a requirement. */
exports.ModeratorPermissions = [
    Permissions.KICK_MEMBERS,
    Permissions.BAN_MEMBERS,
    Permissions.ADMINISTRATOR,
    Permissions.MANAGE_CHANNELS,
    Permissions.MANAGE_GUILD,
    Permissions.MANAGE_MESSAGES,
    Permissions.MANAGE_ROLES,
    Permissions.MANAGE_WEBHOOKS,
    Permissions.MANAGE_GUILD_EXPRESSIONS,
    Permissions.MANAGE_THREADS,
    Permissions.MODERATE_MEMBERS,
    Permissions.VIEW_CREATOR_MONETIZATION_ANALYTICS,
];
exports.AllModeratorPermissions = exports.ModeratorPermissions.reduce((all, p) => all | p, 0n);
exports.AllModeratorPermissionNames = exports.ModeratorPermissions.map(p => exports.PermissionValueToName[String(p)]);
exports.PermissionNames = Object.keys(Permissions);
var ChannelFlags;
(function (ChannelFlags) {
    /** Guild channel is hidden from the guild's feed */
    ChannelFlags[ChannelFlags["GUILD_FEED_REMOVED"] = 1] = "GUILD_FEED_REMOVED";
    /** Thread is pinned to the top of its parent thread-only channel */
    ChannelFlags[ChannelFlags["PINNED"] = 2] = "PINNED";
    /** Guild channel has been removed from the guild's active channels */
    ChannelFlags[ChannelFlags["ACTIVE_CHANNELS_REMOVED"] = 4] = "ACTIVE_CHANNELS_REMOVED";
    /** Thread-only channel requires a tag to create threads in */
    ChannelFlags[ChannelFlags["REQUIRE_TAG"] = 16] = "REQUIRE_TAG";
    /** Channel is marked as spam */
    ChannelFlags[ChannelFlags["IS_SPAM"] = 32] = "IS_SPAM";
    /** Guild channel is used as a read-only resource for onboarding and is not shown in the channel list */
    ChannelFlags[ChannelFlags["IS_GUILD_RESOURCE_CHANNEL"] = 128] = "IS_GUILD_RESOURCE_CHANNEL";
    /** Channel is created by Clyde AI, which has full access to all message content */
    ChannelFlags[ChannelFlags["CLYDE_AI"] = 256] = "CLYDE_AI";
    /** Guild channel is scheduled for deletion and is not shown in the UI */
    ChannelFlags[ChannelFlags["IS_SCHEDULED_FOR_DELETION"] = 512] = "IS_SCHEDULED_FOR_DELETION";
    /** @deprecated Forum channel is a media channel */
    ChannelFlags[ChannelFlags["IS_MEDIA_CHANNEL"] = 1024] = "IS_MEDIA_CHANNEL";
    /** Guild channel has summaries disabled */
    ChannelFlags[ChannelFlags["SUMMARIES_DISABLED"] = 2048] = "SUMMARIES_DISABLED";
    /** @deprecated Private channel's recipients consented to the application shelf */
    ChannelFlags[ChannelFlags["APPLICATION_SHELF_CONSENT"] = 4096] = "APPLICATION_SHELF_CONSENT";
    /** Role subscription tier for this guild channel has not been published yet */
    ChannelFlags[ChannelFlags["IS_ROLE_SUBSCRIPTION_TEMPLATE_PREVIEW_CHANNEL"] = 8192] = "IS_ROLE_SUBSCRIPTION_TEMPLATE_PREVIEW_CHANNEL";
    /** Group DM is used for broadcasting a live stream */
    ChannelFlags[ChannelFlags["IS_BROADCASTING"] = 16384] = "IS_BROADCASTING";
    /** Media channel has the embedded download options hidden for media attachments */
    ChannelFlags[ChannelFlags["HIDE_MEDIA_DOWNLOAD_OPTIONS"] = 32768] = "HIDE_MEDIA_DOWNLOAD_OPTIONS";
    /** Group DM is used for guild join request interviews */
    ChannelFlags[ChannelFlags["IS_JOIN_REQUEST_INTERVIEW_CHANNEL"] = 65536] = "IS_JOIN_REQUEST_INTERVIEW_CHANNEL";
    /** @deprecated Use `CHANNEL_OBFUSCATED`. This will be removed in `1.17.0` */
    ChannelFlags[ChannelFlags["OBFUSCATED"] = 131072] = "OBFUSCATED";
    /** Channel's metadata has been obfuscated because the current user cannot view it */
    ChannelFlags[ChannelFlags["CHANNEL_OBFUSCATED"] = 131072] = "CHANNEL_OBFUSCATED";
    /** Forum channel is the guild's moderator queue */
    ChannelFlags[ChannelFlags["IS_MODERATOR_REPORT_CHANNEL"] = 524288] = "IS_MODERATOR_REPORT_CHANNEL";
    /** Channel is marked as a spoiler channel */
    ChannelFlags[ChannelFlags["IS_SPOILER_CHANNEL"] = 2097152] = "IS_SPOILER_CHANNEL";
})(ChannelFlags || (exports.ChannelFlags = ChannelFlags = {}));
var SortOrderTypes;
(function (SortOrderTypes) {
    /** Sort by the most recently active threads */
    SortOrderTypes[SortOrderTypes["LATEST_ACTIVITY"] = 0] = "LATEST_ACTIVITY";
    SortOrderTypes[SortOrderTypes["CREATION_DATE"] = 1] = "CREATION_DATE";
})(SortOrderTypes || (exports.SortOrderTypes = SortOrderTypes = {}));
var ForumLayoutTypes;
(function (ForumLayoutTypes) {
    /** No layout type explicitly set */
    ForumLayoutTypes[ForumLayoutTypes["DEFAULT"] = 0] = "DEFAULT";
    /** Threads are displayed in a list */
    ForumLayoutTypes[ForumLayoutTypes["LIST"] = 1] = "LIST";
    /** Threads are displayed in a collection of tiles */
    ForumLayoutTypes[ForumLayoutTypes["GRID"] = 2] = "GRID";
})(ForumLayoutTypes || (exports.ForumLayoutTypes = ForumLayoutTypes = {}));
var TeamMembershipState;
(function (TeamMembershipState) {
    /** The user is invited */
    TeamMembershipState[TeamMembershipState["INVITED"] = 1] = "INVITED";
    /** The user has accepted the invite */
    TeamMembershipState[TeamMembershipState["ACCEPTED"] = 2] = "ACCEPTED";
})(TeamMembershipState || (exports.TeamMembershipState = TeamMembershipState = {}));
var OAuthScopes;
(function (OAuthScopes) {
    /** allows your app to fetch data from a user's "Now Playing/Recently Played" list - requires Discord approval */
    OAuthScopes["ACTIVITIES_READ"] = "activities.read";
    /** allows your app to update a user's activity - requires Discord approval (NOT REQUIRED FOR [GAMESDK ACTIVITY MANAGER](https://discord.com/developers/docs/game-sdk/activities)) */
    OAuthScopes["ACTIVITIES_WRITE"] = "activities.write";
    /** allows your app to read build data for a user's applications */
    OAuthScopes["APPLICATIONS_BUILDS_READ"] = "applications.builds.read";
    /** allows your app to upload/update builds for a user's applications - requires Discord approval */
    OAuthScopes["APPLICATIONS_BUILDS_UPLOAD"] = "applications.builds.upload";
    /** allows your app to use [commands](https://discord.com/developers/docs/interactions/application-commands) in a guild */
    OAuthScopes["APPLICATIONS_COMMANDS"] = "applications.commands";
    OAuthScopes["APPLICATIONS_COMMANDS_PERMISSIONS_UPDATE"] = "applications.commands.permissions.update";
    /** allows your app to update its [commands](https://discord.com/developers/docs/interactions/application-commands) using a Bearer token - [client credentials grant](https://discord.com/developers/docs/topics/oauth2#client-credentials-grant) only */
    OAuthScopes["APPLICATIONS_COMMANDS_UPDATE"] = "applications.commands.update";
    /** allows your app to read entitlements for a user's applications */
    OAuthScopes["APPLICATIONS_ENTITLEMENTS"] = "applications.entitlements";
    /** allows your app to read and update store data (SKUs, store listings, achievements, etc.) for a user's applications */
    OAuthScopes["APPLICATIONS_STORE_UPDATE"] = "applications.store.update";
    /** for oauth2 bots, this puts the bot in the user's selected guild by default */
    OAuthScopes["BOT"] = "bot";
    /** allows [/users/@me/connections](https://discord.com/developers/docs/resources/user#get-user-connections) to return linked third-party accounts */
    OAuthScopes["CONNECTIONS"] = "connections";
    /** allows your app to see information about the user's DMs and group DMs - requires Discord approval */
    OAuthScopes["DM_CHANNELS_READ"] = "dm_channels.read";
    /** enables [/users/@me](https://discord.com/developers/docs/resources/user#get-current-user) to return an `email` */
    OAuthScopes["EMAIL"] = "email";
    /** allows your app to [join users to a group dm](https://discord.com/developers/docs/resources/channel#group-dm-add-recipient) */
    OAuthScopes["GDM_JOIN"] = "gdm.join";
    /** allows [/users/@me/guilds](https://discord.com/developers/docs/resources/user#get-current-user-guilds) to return basic information about all of a user's guilds */
    OAuthScopes["GUILDS"] = "guilds";
    /** allows [/guilds/\{guild.id\}/members/\{user.id\}](https://discord.com/developers/docs/resources/guild#add-guild-member) to be used for joining users to a guild */
    OAuthScopes["GUILDS_JOIN"] = "guilds.join";
    /** allows [/users/@me/guilds/\{guild.id\}/member](https://discord.com/developers/docs/resources/user#get-current-user-guild-member) to return a user's member information in a guild */
    OAuthScopes["GUILDS_MEMBERS_READ"] = "guilds.members.read";
    /** allows [/users/@me](https://discord.com/developers/docs/resources/user#get-current-user) without `email` */
    OAuthScopes["IDENTIFY"] = "identify";
    /** allows your app to read a user's Nitro subscription type as defined by `premium_type` on the User object - only available to approved partners */
    OAuthScopes["IDENTIFY_PREMIUM"] = "identify.premium";
    /** for local rpc server api access, this allows you to read messages from all client channels (otherwise restricted to channels/guilds your app creates) */
    OAuthScopes["MESSAGES_READ"] = "messages.read";
    /** enables OpenID Connect endpoints and ID token claims */
    OAuthScopes["OPENID"] = "openid";
    /** allows your app to know a user's friends and implicit relationships */
    OAuthScopes["RELATIONSHIPS_READ"] = "relationships.read";
    /** allows your app to update a user's connection and metadata for the app */
    OAuthScopes["ROLE_CONNECTIONS_WRITE"] = "role_connections.write";
    /** for local rpc server access, this allows you to control a user's local Discord client - requires Discord approval */
    OAuthScopes["RPC"] = "rpc";
    /** for local rpc server access, this allows you to receive notifications pushed out to the user - requires Discord approval */
    OAuthScopes["RPC_ACTIVITIES_READ"] = "rpc.activities.read";
    /** for local rpc server access, this allows you to update a user's activity - requires Discord approval */
    OAuthScopes["RPC_ACTIVITIES_WRITE"] = "rpc.activities.write";
    /** for local rpc server access, this allows you to receive notifications pushed out to the user - requires Discord approval */
    OAuthScopes["RPC_NOTIFICATIONS_READ"] = "rpc.notifications.read";
    /** for local rpc server access, this allows you to read a user's voice settings and listen for voice events - requires Discord approval */
    OAuthScopes["RPC_VOICE_READ"] = "rpc.voice.read";
    /** for local rpc server access, this allows you to update a user's voice settings - requires Discord approval */
    OAuthScopes["RPC_VOICE_WRITE"] = "rpc.voice.write";
    /** allows your app to connect to voice on user's behalf and see all the voice members - requires Discord approval */
    OAuthScopes["VOICE"] = "voice";
    /** This generates a webhook that is returned in the oauth token response for authorization code grants. */
    OAuthScopes["WEBHOOK_INCOMING"] = "webhook.incoming";
})(OAuthScopes || (exports.OAuthScopes = OAuthScopes = {}));
var ComponentTypes;
(function (ComponentTypes) {
    /** A container for other components */
    ComponentTypes[ComponentTypes["ACTION_ROW"] = 1] = "ACTION_ROW";
    /** A button object */
    ComponentTypes[ComponentTypes["BUTTON"] = 2] = "BUTTON";
    /** Select menu for picking from defined text options */
    ComponentTypes[ComponentTypes["STRING_SELECT"] = 3] = "STRING_SELECT";
    /** Text input object */
    ComponentTypes[ComponentTypes["TEXT_INPUT"] = 4] = "TEXT_INPUT";
    /** Select menu for users */
    ComponentTypes[ComponentTypes["USER_SELECT"] = 5] = "USER_SELECT";
    /** Select menu for roles */
    ComponentTypes[ComponentTypes["ROLE_SELECT"] = 6] = "ROLE_SELECT";
    /** Select menu for mentionables (users and roles) */
    ComponentTypes[ComponentTypes["MENTIONABLE_SELECT"] = 7] = "MENTIONABLE_SELECT";
    /** Select menu for channels */
    ComponentTypes[ComponentTypes["CHANNEL_SELECT"] = 8] = "CHANNEL_SELECT";
    /** Container to display text alongside an accessory component */
    ComponentTypes[ComponentTypes["SECTION"] = 9] = "SECTION";
    /** Markdown text */
    ComponentTypes[ComponentTypes["TEXT_DISPLAY"] = 10] = "TEXT_DISPLAY";
    /** Small image that can be used as an accessory */
    ComponentTypes[ComponentTypes["THUMBNAIL"] = 11] = "THUMBNAIL";
    /** Display images and other media */
    ComponentTypes[ComponentTypes["MEDIA_GALLERY"] = 12] = "MEDIA_GALLERY";
    /** Displays an attached file */
    ComponentTypes[ComponentTypes["FILE"] = 13] = "FILE";
    /** Component to add vertical padding between other components */
    ComponentTypes[ComponentTypes["SEPARATOR"] = 14] = "SEPARATOR";
    /** Displays an activity feed entry */
    ComponentTypes[ComponentTypes["CONTENT_INVENTORY_ENTRY"] = 16] = "CONTENT_INVENTORY_ENTRY";
    /** Container that visually groups a set of components */
    ComponentTypes[ComponentTypes["CONTAINER"] = 17] = "CONTAINER";
    /** Container associating a label and description with a component */
    ComponentTypes[ComponentTypes["LABEL"] = 18] = "LABEL";
    /** Component to upload one or more files */
    ComponentTypes[ComponentTypes["FILE_UPLOAD"] = 19] = "FILE_UPLOAD";
    /** A user's Checkpoint (yearly recap) card. Cannot be sent by applications. */
    ComponentTypes[ComponentTypes["CHECKPOINT_CARD"] = 20] = "CHECKPOINT_CARD";
    /** Single-choice set of radio options */
    ComponentTypes[ComponentTypes["RADIO_GROUP"] = 21] = "RADIO_GROUP";
    /** Multi-select group of checkboxes */
    ComponentTypes[ComponentTypes["CHECKBOX_GROUP"] = 22] = "CHECKBOX_GROUP";
    /** Single checkbox for binary choice */
    ComponentTypes[ComponentTypes["CHECKBOX"] = 23] = "CHECKBOX";
    /** Expandable groups of components */
    ComponentTypes[ComponentTypes["COLLAPSIBLE"] = 24] = "COLLAPSIBLE";
    /** Button that opens a menu of actions */
    ComponentTypes[ComponentTypes["OVERFLOW_MENU"] = 25] = "OVERFLOW_MENU";
    /** An action inside an overflow menu */
    ComponentTypes[ComponentTypes["MENU_ACTION_ITEM"] = 26] = "MENU_ACTION_ITEM";
    /** Color selection input */
    ComponentTypes[ComponentTypes["COLOR_PICKER"] = 28] = "COLOR_PICKER";
})(ComponentTypes || (exports.ComponentTypes = ComponentTypes = {}));
var ButtonStyles;
(function (ButtonStyles) {
    /** The most important or recommended action in a group of options */
    ButtonStyles[ButtonStyles["PRIMARY"] = 1] = "PRIMARY";
    /** Alternative or supporting actions */
    ButtonStyles[ButtonStyles["SECONDARY"] = 2] = "SECONDARY";
    /** Positive confirmation or completion actions */
    ButtonStyles[ButtonStyles["SUCCESS"] = 3] = "SUCCESS";
    /** An action with irreversible consequences */
    ButtonStyles[ButtonStyles["DANGER"] = 4] = "DANGER";
    /** Navigates to a URL */
    ButtonStyles[ButtonStyles["LINK"] = 5] = "LINK";
    /** Purchase */
    ButtonStyles[ButtonStyles["PREMIUM"] = 6] = "PREMIUM";
})(ButtonStyles || (exports.ButtonStyles = ButtonStyles = {}));
var MenuActionItemStyles;
(function (MenuActionItemStyles) {
    /** A standard action */
    MenuActionItemStyles[MenuActionItemStyles["DEFAULT"] = 1] = "DEFAULT";
    /** An action with irreversible consequences */
    MenuActionItemStyles[MenuActionItemStyles["DANGER"] = 2] = "DANGER";
    /** Navigates to a URL */
    MenuActionItemStyles[MenuActionItemStyles["LINK"] = 3] = "LINK";
})(MenuActionItemStyles || (exports.MenuActionItemStyles = MenuActionItemStyles = {}));
var ThumbnailSizes;
(function (ThumbnailSizes) {
    /** Large, shrinks when there's less room */
    ThumbnailSizes[ThumbnailSizes["LARGE_RESPONSIVE"] = 0] = "LARGE_RESPONSIVE";
    ThumbnailSizes[ThumbnailSizes["LARGE"] = 1] = "LARGE";
    /** Medium, shrinks when there's less room */
    ThumbnailSizes[ThumbnailSizes["MEDIUM_RESPONSIVE"] = 2] = "MEDIUM_RESPONSIVE";
    ThumbnailSizes[ThumbnailSizes["MEDIUM"] = 3] = "MEDIUM";
    ThumbnailSizes[ThumbnailSizes["SMALL"] = 4] = "SMALL";
})(ThumbnailSizes || (exports.ThumbnailSizes = ThumbnailSizes = {}));
var TextInputStyles;
(function (TextInputStyles) {
    /** Single-line input */
    TextInputStyles[TextInputStyles["SHORT"] = 1] = "SHORT";
    /** Multi-line input */
    TextInputStyles[TextInputStyles["PARAGRAPH"] = 2] = "PARAGRAPH";
})(TextInputStyles || (exports.TextInputStyles = TextInputStyles = {}));
var MessageFlags;
(function (MessageFlags) {
    /** Message has been published to subscribed channels (via Channel Following) */
    MessageFlags[MessageFlags["CROSSPOSTED"] = 1] = "CROSSPOSTED";
    /** Message originated from a message in another channel (via Channel Following) */
    MessageFlags[MessageFlags["IS_CROSSPOST"] = 2] = "IS_CROSSPOST";
    /** Embeds will not be included when serializing this message */
    MessageFlags[MessageFlags["SUPPRESS_EMBEDS"] = 4] = "SUPPRESS_EMBEDS";
    /** Source message for this crosspost has been deleted (via Channel Following) */
    MessageFlags[MessageFlags["SOURCE_MESSAGE_DELETED"] = 8] = "SOURCE_MESSAGE_DELETED";
    /** Message came from the urgent message system */
    MessageFlags[MessageFlags["URGENT"] = 16] = "URGENT";
    /** Message has an associated thread, with the same ID as the message */
    MessageFlags[MessageFlags["HAS_THREAD"] = 32] = "HAS_THREAD";
    /** Message is only visible to the user who invoked the interaction */
    MessageFlags[MessageFlags["EPHEMERAL"] = 64] = "EPHEMERAL";
    /** Message is an interaction response and the bot is "thinking" */
    MessageFlags[MessageFlags["LOADING"] = 128] = "LOADING";
    /** Some roles were not mentioned and added to the thread (caps at 250) */
    MessageFlags[MessageFlags["FAILED_TO_MENTION_SOME_ROLES_IN_THREAD"] = 256] = "FAILED_TO_MENTION_SOME_ROLES_IN_THREAD";
    /** Message is hidden from the guild's feed */
    MessageFlags[MessageFlags["GUILD_FEED_HIDDEN"] = 512] = "GUILD_FEED_HIDDEN";
    /** Message contains a link that impersonates Discord */
    MessageFlags[MessageFlags["SHOULD_SHOW_LINK_NOT_DISCORD_WARNING"] = 1024] = "SHOULD_SHOW_LINK_NOT_DISCORD_WARNING";
    /** Message will not trigger push and desktop notifications */
    MessageFlags[MessageFlags["SUPPRESS_NOTIFICATIONS"] = 4096] = "SUPPRESS_NOTIFICATIONS";
    /** Message's audio attachment is rendered as a voice message */
    MessageFlags[MessageFlags["IS_VOICE_MESSAGE"] = 8192] = "IS_VOICE_MESSAGE";
    /** Message has a forwarded message snapshot attached */
    MessageFlags[MessageFlags["HAS_SNAPSHOT"] = 16384] = "HAS_SNAPSHOT";
    /** Message contains components from version 2 of the UI kit */
    MessageFlags[MessageFlags["IS_COMPONENTS_V2"] = 32768] = "IS_COMPONENTS_V2";
    /** Message was triggered by the social layer integration */
    MessageFlags[MessageFlags["SENT_BY_SOCIAL_LAYER_INTEGRATION"] = 65536] = "SENT_BY_SOCIAL_LAYER_INTEGRATION";
    /** Message is hidden because the author is suspended */
    MessageFlags[MessageFlags["HIDDEN_SUSPENDED_USER"] = 131072] = "HIDDEN_SUSPENDED_USER";
    /** Marks guild boosted message as the first person to boost the guild */
    MessageFlags[MessageFlags["IS_FIRST_BOOSTER"] = 262144] = "IS_FIRST_BOOSTER";
    /** Message is marked as official for the verified guild */
    MessageFlags[MessageFlags["IS_GUILD_OFFICIAL"] = 524288] = "IS_GUILD_OFFICIAL";
})(MessageFlags || (exports.MessageFlags = MessageFlags = {}));
var MessageTypes;
(function (MessageTypes) {
    /** A default message (see below) */
    MessageTypes[MessageTypes["DEFAULT"] = 0] = "DEFAULT";
    /** A message sent when a user is added to a group DM or thread */
    MessageTypes[MessageTypes["RECIPIENT_ADD"] = 1] = "RECIPIENT_ADD";
    /** A message sent when a user is removed from a group DM or thread */
    MessageTypes[MessageTypes["RECIPIENT_REMOVE"] = 2] = "RECIPIENT_REMOVE";
    /** A message sent when a user creates a call in a private channel */
    MessageTypes[MessageTypes["CALL"] = 3] = "CALL";
    /** A message sent when a group DM or thread's name is changed */
    MessageTypes[MessageTypes["CHANNEL_NAME_CHANGE"] = 4] = "CHANNEL_NAME_CHANGE";
    /** A message sent when a group DM's icon is changed */
    MessageTypes[MessageTypes["CHANNEL_ICON_CHANGE"] = 5] = "CHANNEL_ICON_CHANGE";
    /** A message sent when a message is pinned in a channel */
    MessageTypes[MessageTypes["CHANNEL_PINNED_MESSAGE"] = 6] = "CHANNEL_PINNED_MESSAGE";
    /** A message sent when a user joins a guild */
    MessageTypes[MessageTypes["USER_JOIN"] = 7] = "USER_JOIN";
    /** A message sent when a user subscribes to (boosts) a guild */
    MessageTypes[MessageTypes["GUILD_BOOST"] = 8] = "GUILD_BOOST";
    /** A message sent when a user subscribes to (boosts) a guild to tier 1 */
    MessageTypes[MessageTypes["GUILD_BOOST_TIER_1"] = 9] = "GUILD_BOOST_TIER_1";
    /** A message sent when a user subscribes to (boosts) a guild to tier 2 */
    MessageTypes[MessageTypes["GUILD_BOOST_TIER_2"] = 10] = "GUILD_BOOST_TIER_2";
    /** A message sent when a user subscribes to (boosts) a guild to tier 3 */
    MessageTypes[MessageTypes["GUILD_BOOST_TIER_3"] = 11] = "GUILD_BOOST_TIER_3";
    /** A message sent when a news channel is followed */
    MessageTypes[MessageTypes["CHANNEL_FOLLOW_ADD"] = 12] = "CHANNEL_FOLLOW_ADD";
    /** @deprecated A message sent when a user starts streaming in a guild */
    MessageTypes[MessageTypes["GUILD_STREAM"] = 13] = "GUILD_STREAM";
    /** A message sent when a guild is disqualified from discovery */
    MessageTypes[MessageTypes["GUILD_DISCOVERY_DISQUALIFIED"] = 14] = "GUILD_DISCOVERY_DISQUALIFIED";
    /** A message sent when a guild requalifies for discovery */
    MessageTypes[MessageTypes["GUILD_DISCOVERY_REQUALIFIED"] = 15] = "GUILD_DISCOVERY_REQUALIFIED";
    /** A message sent when a guild has failed discovery requirements for a week */
    MessageTypes[MessageTypes["GUILD_DISCOVERY_GRACE_PERIOD_INITIAL_WARNING"] = 16] = "GUILD_DISCOVERY_GRACE_PERIOD_INITIAL_WARNING";
    /** A message sent when a guild has failed discovery requirements for 3 weeks */
    MessageTypes[MessageTypes["GUILD_DISCOVERY_GRACE_PERIOD_FINAL_WARNING"] = 17] = "GUILD_DISCOVERY_GRACE_PERIOD_FINAL_WARNING";
    /** A message sent when a thread is created */
    MessageTypes[MessageTypes["THREAD_CREATED"] = 18] = "THREAD_CREATED";
    /** A message sent when a user replies to a message */
    MessageTypes[MessageTypes["REPLY"] = 19] = "REPLY";
    /** A message sent when a user uses a slash command */
    MessageTypes[MessageTypes["CHAT_INPUT_COMMAND"] = 20] = "CHAT_INPUT_COMMAND";
    /** A message sent when a thread starter message is added to a thread */
    MessageTypes[MessageTypes["THREAD_STARTER_MESSAGE"] = 21] = "THREAD_STARTER_MESSAGE";
    /** A message sent to remind users to invite friends to a guild */
    MessageTypes[MessageTypes["GUILD_INVITE_REMINDER"] = 22] = "GUILD_INVITE_REMINDER";
    /** A message sent when a user uses a context menu command */
    MessageTypes[MessageTypes["CONTEXT_MENU_COMMAND"] = 23] = "CONTEXT_MENU_COMMAND";
    /** A message sent when auto moderation takes an action */
    MessageTypes[MessageTypes["AUTO_MODERATION_ACTION"] = 24] = "AUTO_MODERATION_ACTION";
    /** A message sent when a user purchases or renews a role subscription */
    MessageTypes[MessageTypes["ROLE_SUBSCRIPTION_PURCHASE"] = 25] = "ROLE_SUBSCRIPTION_PURCHASE";
    /** A message sent when a user is upsold to a premium interaction */
    MessageTypes[MessageTypes["INTERACTION_PREMIUM_UPSELL"] = 26] = "INTERACTION_PREMIUM_UPSELL";
    /** A message sent when a stage channel starts */
    MessageTypes[MessageTypes["STAGE_START"] = 27] = "STAGE_START";
    /** A message sent when a stage channel ends */
    MessageTypes[MessageTypes["STAGE_END"] = 28] = "STAGE_END";
    /** A message sent when a user starts speaking in a stage channel */
    MessageTypes[MessageTypes["STAGE_SPEAKER"] = 29] = "STAGE_SPEAKER";
    /** A message sent when a user raises their hand in a stage channel */
    MessageTypes[MessageTypes["STAGE_RAISE_HAND"] = 30] = "STAGE_RAISE_HAND";
    /** A message sent when a stage channel's topic is changed */
    MessageTypes[MessageTypes["STAGE_TOPIC_CHANGE"] = 31] = "STAGE_TOPIC_CHANGE";
    /** A message sent when a user purchases an application premium subscription */
    MessageTypes[MessageTypes["GUILD_APPLICATION_PREMIUM_SUBSCRIPTION"] = 32] = "GUILD_APPLICATION_PREMIUM_SUBSCRIPTION";
    /** @deprecated A message sent when a user adds an application to group DM */
    MessageTypes[MessageTypes["PRIVATE_CHANNEL_INTEGRATION_ADDED"] = 33] = "PRIVATE_CHANNEL_INTEGRATION_ADDED";
    /** @deprecated A message sent when a user removed an application from a group DM */
    MessageTypes[MessageTypes["PRIVATE_CHANNEL_INTEGRATION_REMOVED"] = 34] = "PRIVATE_CHANNEL_INTEGRATION_REMOVED";
    /** A message sent when a user gifts a premium (Nitro) referral */
    MessageTypes[MessageTypes["PREMIUM_REFERRAL"] = 35] = "PREMIUM_REFERRAL";
    /** A message sent when a user enabled lockdown for the guild */
    MessageTypes[MessageTypes["GUILD_INCIDENT_ALERT_MODE_ENABLED"] = 36] = "GUILD_INCIDENT_ALERT_MODE_ENABLED";
    /** A message sent when a user disables lockdown for the guild */
    MessageTypes[MessageTypes["GUILD_INCIDENT_ALERT_MODE_DISABLED"] = 37] = "GUILD_INCIDENT_ALERT_MODE_DISABLED";
    /** A message sent when a user reports a raid for the guild */
    MessageTypes[MessageTypes["GUILD_INCIDENT_REPORT_RAID"] = 38] = "GUILD_INCIDENT_REPORT_RAID";
    /** A message sent when a user reports a false alarm for the guild */
    MessageTypes[MessageTypes["GUILD_INCIDENT_REPORT_FALSE_ALARM"] = 39] = "GUILD_INCIDENT_REPORT_FALSE_ALARM";
    /** A message sent when no one sends a message in the current channel for 1 hour */
    MessageTypes[MessageTypes["GUILD_DEADCHAT_REVIVE_PROMPT"] = 40] = "GUILD_DEADCHAT_REVIVE_PROMPT";
    /** A message sent when a user buys another user a gift */
    MessageTypes[MessageTypes["CUSTOM_GIFT"] = 41] = "CUSTOM_GIFT";
    MessageTypes[MessageTypes["GUILD_GAMING_STATS_PROMPT"] = 42] = "GUILD_GAMING_STATS_PROMPT";
    /** @deprecated A message sent when a user posts a poll */
    MessageTypes[MessageTypes["POLL"] = 43] = "POLL";
    /** A message sent when a user purchases a guild product */
    MessageTypes[MessageTypes["PURCHASE_NOTIFICATION"] = 44] = "PURCHASE_NOTIFICATION";
    /** @deprecated A message sent when a user invites another user to hangout in a voice channel */
    MessageTypes[MessageTypes["VOICE_HANGOUT_INVITE"] = 45] = "VOICE_HANGOUT_INVITE";
    /** A message sent when a poll is finalized */
    MessageTypes[MessageTypes["POLL_RESULT"] = 46] = "POLL_RESULT";
    /** A message sent by the Discord Updates account when a new changelog is posted */
    MessageTypes[MessageTypes["CHANGELOG"] = 47] = "CHANGELOG";
    /** A message sent when a Nitro promotion is triggered */
    MessageTypes[MessageTypes["NITRO_NOTIFICATION"] = 48] = "NITRO_NOTIFICATION";
    /** A message sent when a voice channel is linked to a lobby */
    MessageTypes[MessageTypes["CHANNEL_LINKED_TO_LOBBY"] = 49] = "CHANNEL_LINKED_TO_LOBBY";
    /** A local-only ephemeral message sent when a user is prompted to gift Nitro to a friend on their friendship anniversary */
    MessageTypes[MessageTypes["GIFTING_PROMPT"] = 50] = "GIFTING_PROMPT";
    /** A local-only message sent when a user receives an in-game message NUX */
    MessageTypes[MessageTypes["IN_GAME_MESSAGE_NUX"] = 51] = "IN_GAME_MESSAGE_NUX";
    /** A message sent when a user accepts a guild join request */
    MessageTypes[MessageTypes["GUILD_JOIN_REQUEST_ACCEPT_NOTIFICATION"] = 52] = "GUILD_JOIN_REQUEST_ACCEPT_NOTIFICATION";
    /** A message sent when a user rejects a guild join request */
    MessageTypes[MessageTypes["GUILD_JOIN_REQUEST_REJECT_NOTIFICATION"] = 53] = "GUILD_JOIN_REQUEST_REJECT_NOTIFICATION";
    /** A message sent when a user withdraws a guild join request */
    MessageTypes[MessageTypes["GUILD_JOIN_REQUEST_WITHDRAWN_NOTIFICATION"] = 54] = "GUILD_JOIN_REQUEST_WITHDRAWN_NOTIFICATION";
    /** A message sent when a user upgrades to HD streaming */
    MessageTypes[MessageTypes["HD_STREAMING_UPGRADED"] = 55] = "HD_STREAMING_UPGRADED";
    /** @deprecated A message sent when a user sets a DM wallpaper */
    MessageTypes[MessageTypes["CHAT_WALLPAPER_SET"] = 56] = "CHAT_WALLPAPER_SET";
    /** @deprecated A message sent when a user removes a DM wallpaper */
    MessageTypes[MessageTypes["CHAT_WALLPAPER_REMOVE"] = 57] = "CHAT_WALLPAPER_REMOVE";
    /** A message sent when a user resolves a moderation report by deleting the offending message */
    MessageTypes[MessageTypes["REPORT_TO_MOD_DELETED_MESSAGE"] = 58] = "REPORT_TO_MOD_DELETED_MESSAGE";
    /** A message sent when a user resolves a moderation report by timing out the offending user */
    MessageTypes[MessageTypes["REPORT_TO_MOD_TIMEOUT_USER"] = 59] = "REPORT_TO_MOD_TIMEOUT_USER";
    /** A message sent when a user resolves a moderation report by kicking the offending user */
    MessageTypes[MessageTypes["REPORT_TO_MOD_KICK_USER"] = 60] = "REPORT_TO_MOD_KICK_USER";
    /** A message sent when a user resolves a moderation report by banning the offending user */
    MessageTypes[MessageTypes["REPORT_TO_MOD_BAN_USER"] = 61] = "REPORT_TO_MOD_BAN_USER";
    /** A message sent when a user resolves a moderation report */
    MessageTypes[MessageTypes["REPORT_TO_MOD_CLOSED_REPORT"] = 62] = "REPORT_TO_MOD_CLOSED_REPORT";
    /** @deprecated A message sent when a user adds a new emoji to a guild */
    MessageTypes[MessageTypes["EMOJI_ADDED"] = 63] = "EMOJI_ADDED";
    /** A message sent when a user invites another user to join a group Nitro subscription */
    MessageTypes[MessageTypes["PREMIUM_GROUP_INVITE"] = 64] = "PREMIUM_GROUP_INVITE";
    /** A message sent when a user starts a voice channel in a small guild */
    MessageTypes[MessageTypes["VOICE_SESSION"] = 65] = "VOICE_SESSION";
    /** A local-only ephemeral message asking the user to be the first to boost a guild */
    MessageTypes[MessageTypes["GUILD_BOOST_UPSELL"] = 66] = "GUILD_BOOST_UPSELL";
    /** A message sent when a user accepts another user's friend request */
    MessageTypes[MessageTypes["FRIEND_REQUEST_ACCEPTED"] = 67] = "FRIEND_REQUEST_ACCEPTED";
    MessageTypes[MessageTypes["MEDIA_MENTION_MESSAGE"] = 68] = "MEDIA_MENTION_MESSAGE";
})(MessageTypes || (exports.MessageTypes = MessageTypes = {}));
/** Messages of these types cannot be deleted. */
exports.UndeletableMessageTypes = [
    MessageTypes.RECIPIENT_ADD,
    MessageTypes.RECIPIENT_REMOVE,
    MessageTypes.CALL,
    MessageTypes.CHANNEL_NAME_CHANGE,
    MessageTypes.CHANNEL_ICON_CHANGE,
    MessageTypes.THREAD_STARTER_MESSAGE,
];
var MessageActivityTypes;
(function (MessageActivityTypes) {
    /** Join activity invite. */
    MessageActivityTypes[MessageActivityTypes["JOIN"] = 1] = "JOIN";
    /** Spectate activity invite. */
    MessageActivityTypes[MessageActivityTypes["SPECTATE"] = 2] = "SPECTATE";
    /** Listen activity invite. */
    MessageActivityTypes[MessageActivityTypes["LISTEN"] = 3] = "LISTEN";
    /** Watch activity invite. */
    MessageActivityTypes[MessageActivityTypes["WATCH"] = 4] = "WATCH";
    /** Join request activity invite. */
    MessageActivityTypes[MessageActivityTypes["JOIN_REQUEST"] = 5] = "JOIN_REQUEST";
    /** Stream request activity invite. */
    MessageActivityTypes[MessageActivityTypes["STREAM_REQUEST"] = 6] = "STREAM_REQUEST";
})(MessageActivityTypes || (exports.MessageActivityTypes = MessageActivityTypes = {}));
var InteractionTypes;
(function (InteractionTypes) {
    /** Discord is pinging the application */
    InteractionTypes[InteractionTypes["PING"] = 1] = "PING";
    /** User uses an application command */
    InteractionTypes[InteractionTypes["APPLICATION_COMMAND"] = 2] = "APPLICATION_COMMAND";
    /** User triggers a message component */
    InteractionTypes[InteractionTypes["MESSAGE_COMPONENT"] = 3] = "MESSAGE_COMPONENT";
    /** User is requesting an application command option to be auto-completed */
    InteractionTypes[InteractionTypes["APPLICATION_COMMAND_AUTOCOMPLETE"] = 4] = "APPLICATION_COMMAND_AUTOCOMPLETE";
    /** User submits a modal */
    InteractionTypes[InteractionTypes["MODAL_SUBMIT"] = 5] = "MODAL_SUBMIT";
})(InteractionTypes || (exports.InteractionTypes = InteractionTypes = {}));
var InviteTypes;
(function (InviteTypes) {
    /** Joins the user to a guild */
    InviteTypes[InviteTypes["GUILD"] = 0] = "GUILD";
    /** Joins the user to a group DM */
    InviteTypes[InviteTypes["GROUP_DM"] = 1] = "GROUP_DM";
    /** Adds the user as a friend to the inviter */
    InviteTypes[InviteTypes["FRIEND"] = 2] = "FRIEND";
})(InviteTypes || (exports.InviteTypes = InviteTypes = {}));
var InviteTargetTypes;
(function (InviteTargetTypes) {
    /** The invite is for a stream in a voice channel */
    InviteTargetTypes[InviteTargetTypes["STREAM"] = 1] = "STREAM";
    /** The invite is for an embedded application (activity) in a voice channel */
    InviteTargetTypes[InviteTargetTypes["EMBEDDED_APPLICATION"] = 2] = "EMBEDDED_APPLICATION";
    InviteTargetTypes[InviteTargetTypes["ROLE_SUBSCRIPTIONS_PURCHASE"] = 3] = "ROLE_SUBSCRIPTIONS_PURCHASE";
})(InviteTargetTypes || (exports.InviteTargetTypes = InviteTargetTypes = {}));
var GuildScheduledEventPrivacyLevels;
(function (GuildScheduledEventPrivacyLevels) {
    /** Scheduled event or stage instance is only visible to guild members */
    GuildScheduledEventPrivacyLevels[GuildScheduledEventPrivacyLevels["GUILD_ONLY"] = 2] = "GUILD_ONLY";
})(GuildScheduledEventPrivacyLevels || (exports.GuildScheduledEventPrivacyLevels = GuildScheduledEventPrivacyLevels = {}));
var GuildScheduledEventStatuses;
(function (GuildScheduledEventStatuses) {
    /** Scheduled event has not started. */
    GuildScheduledEventStatuses[GuildScheduledEventStatuses["SCHEDULED"] = 1] = "SCHEDULED";
    /** Scheduled event is currently active. */
    GuildScheduledEventStatuses[GuildScheduledEventStatuses["ACTIVE"] = 2] = "ACTIVE";
    /** Scheduled event completed. */
    GuildScheduledEventStatuses[GuildScheduledEventStatuses["COMPLETED"] = 3] = "COMPLETED";
    /** Scheduled event was canceled. */
    GuildScheduledEventStatuses[GuildScheduledEventStatuses["CANCELED"] = 4] = "CANCELED";
})(GuildScheduledEventStatuses || (exports.GuildScheduledEventStatuses = GuildScheduledEventStatuses = {}));
var GuildScheduledEventEntityTypes;
(function (GuildScheduledEventEntityTypes) {
    /** Scheduled event is for a stage instance. */
    GuildScheduledEventEntityTypes[GuildScheduledEventEntityTypes["STAGE_INSTANCE"] = 1] = "STAGE_INSTANCE";
    /** Scheduled event is for a voice channel. */
    GuildScheduledEventEntityTypes[GuildScheduledEventEntityTypes["VOICE"] = 2] = "VOICE";
    /** Scheduled event is external. */
    GuildScheduledEventEntityTypes[GuildScheduledEventEntityTypes["EXTERNAL"] = 3] = "EXTERNAL";
})(GuildScheduledEventEntityTypes || (exports.GuildScheduledEventEntityTypes = GuildScheduledEventEntityTypes = {}));
var StageInstancePrivacyLevels;
(function (StageInstancePrivacyLevels) {
    /** @deprecated Scheduled event or stage instance is visible publicly */
    StageInstancePrivacyLevels[StageInstancePrivacyLevels["PUBLIC"] = 1] = "PUBLIC";
    /** Scheduled event or stage instance is only visible to guild members */
    StageInstancePrivacyLevels[StageInstancePrivacyLevels["GUILD_ONLY"] = 2] = "GUILD_ONLY";
})(StageInstancePrivacyLevels || (exports.StageInstancePrivacyLevels = StageInstancePrivacyLevels = {}));
var AutoModerationEventTypes;
(function (AutoModerationEventTypes) {
    /** When a member sends or edits a message in the guild */
    AutoModerationEventTypes[AutoModerationEventTypes["MESSAGE_SEND"] = 1] = "MESSAGE_SEND";
    AutoModerationEventTypes[AutoModerationEventTypes["MEMBER_UPDATE"] = 2] = "MEMBER_UPDATE";
})(AutoModerationEventTypes || (exports.AutoModerationEventTypes = AutoModerationEventTypes = {}));
var AutoModerationTriggerTypes;
(function (AutoModerationTriggerTypes) {
    /** When message content contains words from a user defined list of keywords (max 6) */
    AutoModerationTriggerTypes[AutoModerationTriggerTypes["KEYWORD"] = 1] = "KEYWORD";
    /** When message content represents generic spam (max 1) */
    AutoModerationTriggerTypes[AutoModerationTriggerTypes["SPAM"] = 3] = "SPAM";
    /** When message content contains words from internal predefined wordsets (max 1) */
    AutoModerationTriggerTypes[AutoModerationTriggerTypes["KEYWORD_PRESET"] = 4] = "KEYWORD_PRESET";
    /** When message content contains more unique mentions than allowed (max 1) */
    AutoModerationTriggerTypes[AutoModerationTriggerTypes["MENTION_SPAM"] = 5] = "MENTION_SPAM";
    AutoModerationTriggerTypes[AutoModerationTriggerTypes["MEMBER_PROFILE"] = 6] = "MEMBER_PROFILE";
})(AutoModerationTriggerTypes || (exports.AutoModerationTriggerTypes = AutoModerationTriggerTypes = {}));
var AutoModerationKeywordPresetTypes;
(function (AutoModerationKeywordPresetTypes) {
    /** Words that may be considered forms of swearing or cursing */
    AutoModerationKeywordPresetTypes[AutoModerationKeywordPresetTypes["PROFANITY"] = 1] = "PROFANITY";
    /** Words that refer to sexually explicit behavior or activity */
    AutoModerationKeywordPresetTypes[AutoModerationKeywordPresetTypes["SEXUAL_CONTENT"] = 2] = "SEXUAL_CONTENT";
    /** Personal insults or words that may be considered hate speech */
    AutoModerationKeywordPresetTypes[AutoModerationKeywordPresetTypes["SLURS"] = 3] = "SLURS";
})(AutoModerationKeywordPresetTypes || (exports.AutoModerationKeywordPresetTypes = AutoModerationKeywordPresetTypes = {}));
var AutoModerationActionTypes;
(function (AutoModerationActionTypes) {
    /** Block a member's message and prevent it from being posted; a custom explanation can be specified and shown to members whenever their message is blocked */
    AutoModerationActionTypes[AutoModerationActionTypes["BLOCK_MESSAGE"] = 1] = "BLOCK_MESSAGE";
    /** Log user content to a specified channel */
    AutoModerationActionTypes[AutoModerationActionTypes["SEND_ALERT_MESSAGE"] = 2] = "SEND_ALERT_MESSAGE";
    AutoModerationActionTypes[AutoModerationActionTypes["TIMEOUT"] = 3] = "TIMEOUT";
    AutoModerationActionTypes[AutoModerationActionTypes["BLOCK_MEMBER_INTERACTION"] = 4] = "BLOCK_MEMBER_INTERACTION";
})(AutoModerationActionTypes || (exports.AutoModerationActionTypes = AutoModerationActionTypes = {}));
var AuditLogActionTypes;
(function (AuditLogActionTypes) {
    /** Guild settings were updated */
    AuditLogActionTypes[AuditLogActionTypes["GUILD_UPDATE"] = 1] = "GUILD_UPDATE";
    /** Channel was created */
    AuditLogActionTypes[AuditLogActionTypes["CHANNEL_CREATE"] = 10] = "CHANNEL_CREATE";
    /** Channel settings were updated */
    AuditLogActionTypes[AuditLogActionTypes["CHANNEL_UPDATE"] = 11] = "CHANNEL_UPDATE";
    /** Channel was deleted */
    AuditLogActionTypes[AuditLogActionTypes["CHANNEL_DELETE"] = 12] = "CHANNEL_DELETE";
    /** Permission overwrite was added to a channel */
    AuditLogActionTypes[AuditLogActionTypes["CHANNEL_OVERWRITE_CREATE"] = 13] = "CHANNEL_OVERWRITE_CREATE";
    /** Permission overwrite was updated for a channel */
    AuditLogActionTypes[AuditLogActionTypes["CHANNEL_OVERWRITE_UPDATE"] = 14] = "CHANNEL_OVERWRITE_UPDATE";
    /** Permission overwrite was deleted from a channel */
    AuditLogActionTypes[AuditLogActionTypes["CHANNEL_OVERWRITE_DELETE"] = 15] = "CHANNEL_OVERWRITE_DELETE";
    /** Channels were reordered */
    AuditLogActionTypes[AuditLogActionTypes["CHANNEL_POSITION_UPDATE"] = 16] = "CHANNEL_POSITION_UPDATE";
    /** Member was removed from guild */
    AuditLogActionTypes[AuditLogActionTypes["MEMBER_KICK"] = 20] = "MEMBER_KICK";
    /** Members were pruned from guild */
    AuditLogActionTypes[AuditLogActionTypes["MEMBER_PRUNE"] = 21] = "MEMBER_PRUNE";
    /** Member was banned from guild */
    AuditLogActionTypes[AuditLogActionTypes["MEMBER_BAN_ADD"] = 22] = "MEMBER_BAN_ADD";
    /** Member was unbanned from guild */
    AuditLogActionTypes[AuditLogActionTypes["MEMBER_BAN_REMOVE"] = 23] = "MEMBER_BAN_REMOVE";
    /** Member was updated in guild */
    AuditLogActionTypes[AuditLogActionTypes["MEMBER_UPDATE"] = 24] = "MEMBER_UPDATE";
    /** Member was added or removed from a role */
    AuditLogActionTypes[AuditLogActionTypes["MEMBER_ROLE_UPDATE"] = 25] = "MEMBER_ROLE_UPDATE";
    /** Member was moved to a different voice channel */
    AuditLogActionTypes[AuditLogActionTypes["MEMBER_MOVE"] = 26] = "MEMBER_MOVE";
    /** Member was disconnected from a voice channel */
    AuditLogActionTypes[AuditLogActionTypes["MEMBER_DISCONNECT"] = 27] = "MEMBER_DISCONNECT";
    /** Bot user was added to guild */
    AuditLogActionTypes[AuditLogActionTypes["BOT_ADD"] = 28] = "BOT_ADD";
    /** Role was created */
    AuditLogActionTypes[AuditLogActionTypes["ROLE_CREATE"] = 30] = "ROLE_CREATE";
    /** Role was edited */
    AuditLogActionTypes[AuditLogActionTypes["ROLE_UPDATE"] = 31] = "ROLE_UPDATE";
    /** Role was deleted */
    AuditLogActionTypes[AuditLogActionTypes["ROLE_DELETE"] = 32] = "ROLE_DELETE";
    /** Roles were reordered */
    AuditLogActionTypes[AuditLogActionTypes["ROLE_POSITION_UPDATE"] = 33] = "ROLE_POSITION_UPDATE";
    /** Guild invite was created */
    AuditLogActionTypes[AuditLogActionTypes["INVITE_CREATE"] = 40] = "INVITE_CREATE";
    /** Guild invite was updated */
    AuditLogActionTypes[AuditLogActionTypes["INVITE_UPDATE"] = 41] = "INVITE_UPDATE";
    /** Guild invite was deleted */
    AuditLogActionTypes[AuditLogActionTypes["INVITE_DELETE"] = 42] = "INVITE_DELETE";
    /** Webhook was created */
    AuditLogActionTypes[AuditLogActionTypes["WEBHOOK_CREATE"] = 50] = "WEBHOOK_CREATE";
    /** Webhook properties or channel were updated */
    AuditLogActionTypes[AuditLogActionTypes["WEBHOOK_UPDATE"] = 51] = "WEBHOOK_UPDATE";
    /** Webhook was deleted */
    AuditLogActionTypes[AuditLogActionTypes["WEBHOOK_DELETE"] = 52] = "WEBHOOK_DELETE";
    /** Emoji was created */
    AuditLogActionTypes[AuditLogActionTypes["EMOJI_CREATE"] = 60] = "EMOJI_CREATE";
    /** Emoji name was updated */
    AuditLogActionTypes[AuditLogActionTypes["EMOJI_UPDATE"] = 61] = "EMOJI_UPDATE";
    /** Emoji was deleted */
    AuditLogActionTypes[AuditLogActionTypes["EMOJI_DELETE"] = 62] = "EMOJI_DELETE";
    /** Single message was deleted */
    AuditLogActionTypes[AuditLogActionTypes["MESSAGE_DELETE"] = 72] = "MESSAGE_DELETE";
    /** Multiple messages were deleted */
    AuditLogActionTypes[AuditLogActionTypes["MESSAGE_BULK_DELETE"] = 73] = "MESSAGE_BULK_DELETE";
    /** Message was pinned to a channel */
    AuditLogActionTypes[AuditLogActionTypes["MESSAGE_PIN"] = 74] = "MESSAGE_PIN";
    /** Message was unpinned from a channel */
    AuditLogActionTypes[AuditLogActionTypes["MESSAGE_UNPIN"] = 75] = "MESSAGE_UNPIN";
    /** Integration was added to guild */
    AuditLogActionTypes[AuditLogActionTypes["INTEGRATION_CREATE"] = 80] = "INTEGRATION_CREATE";
    /** Integration was updated (e.g. its scopes were updated) */
    AuditLogActionTypes[AuditLogActionTypes["INTEGRATION_UPDATE"] = 81] = "INTEGRATION_UPDATE";
    /** Integration was removed from guild */
    AuditLogActionTypes[AuditLogActionTypes["INTEGRATION_DELETE"] = 82] = "INTEGRATION_DELETE";
    /** Stage instance was created (stage channel becomes live) */
    AuditLogActionTypes[AuditLogActionTypes["STAGE_INSTANCE_CREATE"] = 83] = "STAGE_INSTANCE_CREATE";
    /** Stage instance details were updated */
    AuditLogActionTypes[AuditLogActionTypes["STAGE_INSTANCE_UPDATE"] = 84] = "STAGE_INSTANCE_UPDATE";
    /** Stage instance was deleted (stage channel no longer live) */
    AuditLogActionTypes[AuditLogActionTypes["STAGE_INSTANCE_DELETE"] = 85] = "STAGE_INSTANCE_DELETE";
    /** Sticker was created */
    AuditLogActionTypes[AuditLogActionTypes["STICKER_CREATE"] = 90] = "STICKER_CREATE";
    /** Sticker details were updated */
    AuditLogActionTypes[AuditLogActionTypes["STICKER_UPDATE"] = 91] = "STICKER_UPDATE";
    /** Sticker was deleted */
    AuditLogActionTypes[AuditLogActionTypes["STICKER_DELETE"] = 92] = "STICKER_DELETE";
    /** Event was created */
    AuditLogActionTypes[AuditLogActionTypes["GUILD_SCHEDULED_EVENT_CREATE"] = 100] = "GUILD_SCHEDULED_EVENT_CREATE";
    /** Event was updated */
    AuditLogActionTypes[AuditLogActionTypes["GUILD_SCHEDULED_EVENT_UPDATE"] = 101] = "GUILD_SCHEDULED_EVENT_UPDATE";
    /** Event was cancelled */
    AuditLogActionTypes[AuditLogActionTypes["GUILD_SCHEDULED_EVENT_DELETE"] = 102] = "GUILD_SCHEDULED_EVENT_DELETE";
    /** Thread was created in a channel */
    AuditLogActionTypes[AuditLogActionTypes["THREAD_CREATE"] = 110] = "THREAD_CREATE";
    /** Thread was updated */
    AuditLogActionTypes[AuditLogActionTypes["THREAD_UPDATE"] = 111] = "THREAD_UPDATE";
    /** Thread was deleted */
    AuditLogActionTypes[AuditLogActionTypes["THREAD_DELETE"] = 112] = "THREAD_DELETE";
    /** Permissions were updated for a command */
    AuditLogActionTypes[AuditLogActionTypes["APPLICATION_COMMAND_PERMISSION_UPDATE"] = 121] = "APPLICATION_COMMAND_PERMISSION_UPDATE";
    /** Soundboard sound was created */
    AuditLogActionTypes[AuditLogActionTypes["SOUNDBOARD_SOUND_CREATE"] = 130] = "SOUNDBOARD_SOUND_CREATE";
    /** Soundboard sound was updated */
    AuditLogActionTypes[AuditLogActionTypes["SOUNDBOARD_SOUND_UPDATE"] = 131] = "SOUNDBOARD_SOUND_UPDATE";
    /** Soundboard sound was deleted */
    AuditLogActionTypes[AuditLogActionTypes["SOUNDBOARD_SOUND_DELETE"] = 132] = "SOUNDBOARD_SOUND_DELETE";
    /** AutoMod rule was created */
    AuditLogActionTypes[AuditLogActionTypes["AUTO_MODERATION_RULE_CREATE"] = 140] = "AUTO_MODERATION_RULE_CREATE";
    /** AutoMod rule was updated */
    AuditLogActionTypes[AuditLogActionTypes["AUTO_MODERATION_RULE_UPDATE"] = 141] = "AUTO_MODERATION_RULE_UPDATE";
    /** AutoMod rule was deleted */
    AuditLogActionTypes[AuditLogActionTypes["AUTO_MODERATION_RULE_DELETE"] = 142] = "AUTO_MODERATION_RULE_DELETE";
    /** Message was blocked by AutoMod */
    AuditLogActionTypes[AuditLogActionTypes["AUTO_MODERATION_BLOCK_MESSAGE"] = 143] = "AUTO_MODERATION_BLOCK_MESSAGE";
    /** Message was flagged by AutoMod */
    AuditLogActionTypes[AuditLogActionTypes["AUTO_MODERATION_FLAG_TO_CHANNEL"] = 144] = "AUTO_MODERATION_FLAG_TO_CHANNEL";
    /** Member was timed out by AutoMod */
    AuditLogActionTypes[AuditLogActionTypes["AUTO_MODERATION_USER_COMMUNICATION_DISABLED"] = 145] = "AUTO_MODERATION_USER_COMMUNICATION_DISABLED";
    /** Member was quarantined by AutoMod */
    AuditLogActionTypes[AuditLogActionTypes["AUTO_MODERATION_QUARANTINE_USER"] = 146] = "AUTO_MODERATION_QUARANTINE_USER";
    /** Creator monetization request was created */
    AuditLogActionTypes[AuditLogActionTypes["CREATOR_MONETIZATION_REQUEST_CREATED"] = 150] = "CREATOR_MONETIZATION_REQUEST_CREATED";
    /** Creator monetization terms were accepted */
    AuditLogActionTypes[AuditLogActionTypes["CREATOR_MONETIZATION_TERMS_ACCEPTED"] = 151] = "CREATOR_MONETIZATION_TERMS_ACCEPTED";
    AuditLogActionTypes[AuditLogActionTypes["ROLE_PROMPT_CREATE"] = 160] = "ROLE_PROMPT_CREATE";
    AuditLogActionTypes[AuditLogActionTypes["ROLE_PROMPT_UPDATE"] = 161] = "ROLE_PROMPT_UPDATE";
    AuditLogActionTypes[AuditLogActionTypes["ROLE_PROMPT_DELETE"] = 162] = "ROLE_PROMPT_DELETE";
    /** Onboarding prompt was created */
    AuditLogActionTypes[AuditLogActionTypes["ONBOARDING_PROMPT_CREATE"] = 163] = "ONBOARDING_PROMPT_CREATE";
    /** Onboarding prompt was updated */
    AuditLogActionTypes[AuditLogActionTypes["ONBOARDING_PROMPT_UPDATE"] = 164] = "ONBOARDING_PROMPT_UPDATE";
    /** Onboarding prompt was deleted */
    AuditLogActionTypes[AuditLogActionTypes["ONBOARDING_PROMPT_DELETE"] = 165] = "ONBOARDING_PROMPT_DELETE";
    /** Onboarding was initialized */
    AuditLogActionTypes[AuditLogActionTypes["ONBOARDING_CREATE"] = 166] = "ONBOARDING_CREATE";
    /** Onboarding was updated */
    AuditLogActionTypes[AuditLogActionTypes["ONBOARDING_UPDATE"] = 167] = "ONBOARDING_UPDATE";
    /** Message was featured in guild home */
    AuditLogActionTypes[AuditLogActionTypes["GUILD_HOME_FEATURE_ITEM"] = 171] = "GUILD_HOME_FEATURE_ITEM";
    /** Message was removed from guild home */
    AuditLogActionTypes[AuditLogActionTypes["GUILD_HOME_REMOVE_ITEM"] = 172] = "GUILD_HOME_REMOVE_ITEM";
    /** @deprecated Message blocked by harmful links filter */
    AuditLogActionTypes[AuditLogActionTypes["HARMFUL_LINKS_BLOCKED_MESSAGE"] = 180] = "HARMFUL_LINKS_BLOCKED_MESSAGE";
    /** New member welcome was initialized */
    AuditLogActionTypes[AuditLogActionTypes["HOME_SETTINGS_CREATE"] = 190] = "HOME_SETTINGS_CREATE";
    /** New member welcome was updated */
    AuditLogActionTypes[AuditLogActionTypes["HOME_SETTINGS_UPDATE"] = 191] = "HOME_SETTINGS_UPDATE";
    /** Voice channel status was updated */
    AuditLogActionTypes[AuditLogActionTypes["VOICE_CHANNEL_STATUS_CREATE"] = 192] = "VOICE_CHANNEL_STATUS_CREATE";
    /** Voice channel status was deleted */
    AuditLogActionTypes[AuditLogActionTypes["VOICE_CHANNEL_STATUS_DELETE"] = 193] = "VOICE_CHANNEL_STATUS_DELETE";
    /** @deprecated Clyde AI profile was updated */
    AuditLogActionTypes[AuditLogActionTypes["CLYDE_AI_PROFILE_UPDATE"] = 194] = "CLYDE_AI_PROFILE_UPDATE";
    /** Exception was created for a guild scheduled event */
    AuditLogActionTypes[AuditLogActionTypes["GUILD_SCHEDULED_EVENT_EXCEPTION_CREATE"] = 200] = "GUILD_SCHEDULED_EVENT_EXCEPTION_CREATE";
    /** Exception was updated for a guild scheduled event */
    AuditLogActionTypes[AuditLogActionTypes["GUILD_SCHEDULED_EVENT_EXCEPTION_UPDATE"] = 201] = "GUILD_SCHEDULED_EVENT_EXCEPTION_UPDATE";
    /** Exception was deleted for a guild scheduled event */
    AuditLogActionTypes[AuditLogActionTypes["GUILD_SCHEDULED_EVENT_EXCEPTION_DELETE"] = 202] = "GUILD_SCHEDULED_EVENT_EXCEPTION_DELETE";
    /** Member verification settings were updated */
    AuditLogActionTypes[AuditLogActionTypes["GUILD_MEMBER_VERIFICATION_UPDATE"] = 210] = "GUILD_MEMBER_VERIFICATION_UPDATE";
    /** Guild profile was updated */
    AuditLogActionTypes[AuditLogActionTypes["GUILD_PROFILE_UPDATE"] = 211] = "GUILD_PROFILE_UPDATE";
    AuditLogActionTypes[AuditLogActionTypes["PIN_PERMISSION_MIGRATION_COMPLETE"] = 212] = "PIN_PERMISSION_MIGRATION_COMPLETE";
    AuditLogActionTypes[AuditLogActionTypes["BYPASS_SLOWMODE_PERMISSION_MIGRATION_COM"] = 213] = "BYPASS_SLOWMODE_PERMISSION_MIGRATION_COM";
})(AuditLogActionTypes || (exports.AuditLogActionTypes = AuditLogActionTypes = {}));
var ApplicationCommandTypes;
(function (ApplicationCommandTypes) {
    /** Slash commands; a text-based command that shows up when a user types `/` */
    ApplicationCommandTypes[ApplicationCommandTypes["CHAT_INPUT"] = 1] = "CHAT_INPUT";
    /** An UI-based command that shows up when you right click or tap on an user */
    ApplicationCommandTypes[ApplicationCommandTypes["USER"] = 2] = "USER";
    /** An UI-based command that shows up when you right click or tap on a message */
    ApplicationCommandTypes[ApplicationCommandTypes["MESSAGE"] = 3] = "MESSAGE";
    /** An UI-based command that represents the primary way to invoke an app's activity */
    ApplicationCommandTypes[ApplicationCommandTypes["PRIMARY_ENTRY_POINT"] = 4] = "PRIMARY_ENTRY_POINT";
})(ApplicationCommandTypes || (exports.ApplicationCommandTypes = ApplicationCommandTypes = {}));
var ApplicationCommandOptionTypes;
(function (ApplicationCommandOptionTypes) {
    /** A subcommand */
    ApplicationCommandOptionTypes[ApplicationCommandOptionTypes["SUB_COMMAND"] = 1] = "SUB_COMMAND";
    /** A group of subcommands */
    ApplicationCommandOptionTypes[ApplicationCommandOptionTypes["SUB_COMMAND_GROUP"] = 2] = "SUB_COMMAND_GROUP";
    /** A string */
    ApplicationCommandOptionTypes[ApplicationCommandOptionTypes["STRING"] = 3] = "STRING";
    /** An integer between -253 and */
    ApplicationCommandOptionTypes[ApplicationCommandOptionTypes["INTEGER"] = 4] = "INTEGER";
    /** A boolean */
    ApplicationCommandOptionTypes[ApplicationCommandOptionTypes["BOOLEAN"] = 5] = "BOOLEAN";
    /** An user */
    ApplicationCommandOptionTypes[ApplicationCommandOptionTypes["USER"] = 6] = "USER";
    /** A channel (includes all channel types by default) */
    ApplicationCommandOptionTypes[ApplicationCommandOptionTypes["CHANNEL"] = 7] = "CHANNEL";
    /** A role */
    ApplicationCommandOptionTypes[ApplicationCommandOptionTypes["ROLE"] = 8] = "ROLE";
    /** A mentionable entity (currently only users and roles) */
    ApplicationCommandOptionTypes[ApplicationCommandOptionTypes["MENTIONABLE"] = 9] = "MENTIONABLE";
    /** A float/integer between -253 and */
    ApplicationCommandOptionTypes[ApplicationCommandOptionTypes["NUMBER"] = 10] = "NUMBER";
    /** An attachment */
    ApplicationCommandOptionTypes[ApplicationCommandOptionTypes["ATTACHMENT"] = 11] = "ATTACHMENT";
})(ApplicationCommandOptionTypes || (exports.ApplicationCommandOptionTypes = ApplicationCommandOptionTypes = {}));
var ApplicationCommandPermissionTypes;
(function (ApplicationCommandPermissionTypes) {
    /** A role within a guild */
    ApplicationCommandPermissionTypes[ApplicationCommandPermissionTypes["ROLE"] = 1] = "ROLE";
    /** A guild member */
    ApplicationCommandPermissionTypes[ApplicationCommandPermissionTypes["USER"] = 2] = "USER";
    /** A channel within a guild */
    ApplicationCommandPermissionTypes[ApplicationCommandPermissionTypes["CHANNEL"] = 3] = "CHANNEL";
})(ApplicationCommandPermissionTypes || (exports.ApplicationCommandPermissionTypes = ApplicationCommandPermissionTypes = {}));
var InteractionResponseTypes;
(function (InteractionResponseTypes) {
    /** Acknowledge a `PING` interaction */
    InteractionResponseTypes[InteractionResponseTypes["PONG"] = 1] = "PONG";
    /** Respond to an interaction with a message */
    InteractionResponseTypes[InteractionResponseTypes["CHANNEL_MESSAGE_WITH_SOURCE"] = 4] = "CHANNEL_MESSAGE_WITH_SOURCE";
    /** Acknowledge an interaction and send a message later; the user sees a loading state */
    InteractionResponseTypes[InteractionResponseTypes["DEFERRED_CHANNEL_MESSAGE_WITH_SOURCE"] = 5] = "DEFERRED_CHANNEL_MESSAGE_WITH_SOURCE";
    /** Acknowledge an interaction and edit the original message later; the user does not see a loading state */
    InteractionResponseTypes[InteractionResponseTypes["DEFERRED_UPDATE_MESSAGE"] = 6] = "DEFERRED_UPDATE_MESSAGE";
    /** Edit the message that the interacted component was attached to */
    InteractionResponseTypes[InteractionResponseTypes["UPDATE_MESSAGE"] = 7] = "UPDATE_MESSAGE";
    /** Respond to an autocomplete interaction with suggested choices */
    InteractionResponseTypes[InteractionResponseTypes["APPLICATION_COMMAND_AUTOCOMPLETE_RESULT"] = 8] = "APPLICATION_COMMAND_AUTOCOMPLETE_RESULT";
    /** Respond to an interaction with a popup modal */
    InteractionResponseTypes[InteractionResponseTypes["MODAL"] = 9] = "MODAL";
    /** @deprecated */
    InteractionResponseTypes[InteractionResponseTypes["PREMIUM_REQUIRED"] = 10] = "PREMIUM_REQUIRED";
    /** Launch an embedded activity associated with the application */
    InteractionResponseTypes[InteractionResponseTypes["LAUNCH_ACTIVITY"] = 12] = "LAUNCH_ACTIVITY";
})(InteractionResponseTypes || (exports.InteractionResponseTypes = InteractionResponseTypes = {}));
var EntryPointCommandHandlerTypes;
(function (EntryPointCommandHandlerTypes) {
    /** The application handles the interaction using an interaction token */
    EntryPointCommandHandlerTypes[EntryPointCommandHandlerTypes["APP_HANDLER"] = 1] = "APP_HANDLER";
    /** Discord handles the interaction by launching an embedded activity and sending a follow-up message without coordinating with the app */
    EntryPointCommandHandlerTypes[EntryPointCommandHandlerTypes["DISCORD_LAUNCH_ACTIVITY"] = 2] = "DISCORD_LAUNCH_ACTIVITY";
})(EntryPointCommandHandlerTypes || (exports.EntryPointCommandHandlerTypes = EntryPointCommandHandlerTypes = {}));
var Intents;
(function (Intents) {
    /** Guilds and unavailable guild events. */
    Intents[Intents["GUILDS"] = 1] = "GUILDS";
    /** Guild member events. */
    Intents[Intents["GUILD_MEMBERS"] = 2] = "GUILD_MEMBERS";
    /** Guild moderation events, including bans. */
    Intents[Intents["GUILD_MODERATION"] = 4] = "GUILD_MODERATION";
    /** @deprecated Guild emoji and sticker events. Use `GUILD_EXPRESSIONS`. */
    Intents[Intents["GUILD_EMOJIS_AND_STICKERS"] = 8] = "GUILD_EMOJIS_AND_STICKERS";
    /** Guild emoji, sticker, and soundboard expression events. */
    Intents[Intents["GUILD_EXPRESSIONS"] = 8] = "GUILD_EXPRESSIONS";
    /** Guild integration events. */
    Intents[Intents["GUILD_INTEGRATIONS"] = 16] = "GUILD_INTEGRATIONS";
    /** Guild webhook events. */
    Intents[Intents["GUILD_WEBHOOKS"] = 32] = "GUILD_WEBHOOKS";
    /** Guild invite events. */
    Intents[Intents["GUILD_INVITES"] = 64] = "GUILD_INVITES";
    /** Guild voice state events. */
    Intents[Intents["GUILD_VOICE_STATES"] = 128] = "GUILD_VOICE_STATES";
    /** Guild presence events. */
    Intents[Intents["GUILD_PRESENCES"] = 256] = "GUILD_PRESENCES";
    /** Guild message create/update/delete events. */
    Intents[Intents["GUILD_MESSAGES"] = 512] = "GUILD_MESSAGES";
    /** Guild message reaction events. */
    Intents[Intents["GUILD_MESSAGE_REACTIONS"] = 1024] = "GUILD_MESSAGE_REACTIONS";
    /** Guild message typing events. */
    Intents[Intents["GUILD_MESSAGE_TYPING"] = 2048] = "GUILD_MESSAGE_TYPING";
    /** Direct message create/update/delete events. */
    Intents[Intents["DIRECT_MESSAGES"] = 4096] = "DIRECT_MESSAGES";
    /** Direct message reaction events. */
    Intents[Intents["DIRECT_MESSAGE_REACTIONS"] = 8192] = "DIRECT_MESSAGE_REACTIONS";
    /** Direct message typing events. */
    Intents[Intents["DIRECT_MESSAGE_TYPING"] = 16384] = "DIRECT_MESSAGE_TYPING";
    /** Message content fields for message events. */
    Intents[Intents["MESSAGE_CONTENT"] = 32768] = "MESSAGE_CONTENT";
    /** Guild scheduled event events. */
    Intents[Intents["GUILD_SCHEDULED_EVENTS"] = 65536] = "GUILD_SCHEDULED_EVENTS";
    /** Auto Moderation rule create/update/delete events. */
    Intents[Intents["AUTO_MODERATION_CONFIGURATION"] = 1048576] = "AUTO_MODERATION_CONFIGURATION";
    /** Auto Moderation action execution events. */
    Intents[Intents["AUTO_MODERATION_EXECUTION"] = 2097152] = "AUTO_MODERATION_EXECUTION";
    /** Guild poll vote events. */
    Intents[Intents["GUILD_MESSAGE_POLLS"] = 16777216] = "GUILD_MESSAGE_POLLS";
    /** Direct message poll vote events. */
    Intents[Intents["DIRECT_MESSAGE_POLLS"] = 33554432] = "DIRECT_MESSAGE_POLLS";
})(Intents || (exports.Intents = Intents = {}));
var GatewayCapabilities;
(function (GatewayCapabilities) {
    /** Receive channels the client can't view over the gateway, with their metadata obfuscated. */
    GatewayCapabilities[GatewayCapabilities["CHANNEL_OBFUSCATION"] = 32768] = "CHANNEL_OBFUSCATION";
})(GatewayCapabilities || (exports.GatewayCapabilities = GatewayCapabilities = {}));
// @TODO: find a way to make the above not manual, if possible
exports.NonPrivilegedIntents = [
    Intents.GUILDS,
    Intents.GUILD_MODERATION,
    Intents.GUILD_EXPRESSIONS,
    Intents.GUILD_INTEGRATIONS,
    Intents.GUILD_WEBHOOKS,
    Intents.GUILD_INVITES,
    Intents.GUILD_VOICE_STATES,
    Intents.GUILD_MESSAGES,
    Intents.GUILD_MESSAGE_REACTIONS,
    Intents.GUILD_MESSAGE_TYPING,
    Intents.DIRECT_MESSAGES,
    Intents.DIRECT_MESSAGE_REACTIONS,
    Intents.DIRECT_MESSAGE_TYPING,
    Intents.GUILD_SCHEDULED_EVENTS,
    Intents.AUTO_MODERATION_CONFIGURATION,
    Intents.AUTO_MODERATION_EXECUTION,
    Intents.GUILD_MESSAGE_POLLS,
    Intents.DIRECT_MESSAGE_POLLS,
];
exports.AllNonPrivilegedIntents = exports.NonPrivilegedIntents.reduce((all, p) => all | p, 0);
exports.PrivilegedIntents = [
    Intents.GUILD_MEMBERS,
    Intents.GUILD_PRESENCES,
    Intents.MESSAGE_CONTENT,
];
exports.AllPrivilegedIntents = exports.PrivilegedIntents.reduce((all, p) => all | p, 0);
exports.AllIntents = exports.AllNonPrivilegedIntents | exports.AllPrivilegedIntents;
exports.PrivilegedIntentMapping = [
    [Intents.GUILD_PRESENCES, [ApplicationFlags.GATEWAY_PRESENCE, ApplicationFlags.GATEWAY_PRESENCE_LIMITED]],
    [Intents.GUILD_MEMBERS, [ApplicationFlags.GATEWAY_GUILD_MEMBERS, ApplicationFlags.GATEWAY_GUILD_MEMBERS_LIMITED]],
    [Intents.MESSAGE_CONTENT, [ApplicationFlags.GATEWAY_MESSAGE_CONTENT, ApplicationFlags.GATEWAY_MESSAGE_CONTENT_LIMITED]],
];
var GatewayOPCodes;
(function (GatewayOPCodes) {
    /** An event was dispatched */
    GatewayOPCodes[GatewayOPCodes["DISPATCH"] = 0] = "DISPATCH";
    /** Keep the WebSocket connection alive */
    GatewayOPCodes[GatewayOPCodes["HEARTBEAT"] = 1] = "HEARTBEAT";
    /** Start a new session during the initial handshake */
    GatewayOPCodes[GatewayOPCodes["IDENTIFY"] = 2] = "IDENTIFY";
    /** Update the client's presence */
    GatewayOPCodes[GatewayOPCodes["PRESENCE_UPDATE"] = 3] = "PRESENCE_UPDATE";
    /** Join/leave or move between voice channels and calls */
    GatewayOPCodes[GatewayOPCodes["VOICE_STATE_UPDATE"] = 4] = "VOICE_STATE_UPDATE";
    /** Resume a previous session that was disconnected */
    GatewayOPCodes[GatewayOPCodes["RESUME"] = 6] = "RESUME";
    /** You should attempt to reconnect and resume immediately */
    GatewayOPCodes[GatewayOPCodes["RECONNECT"] = 7] = "RECONNECT";
    /** Request information about guild members */
    GatewayOPCodes[GatewayOPCodes["REQUEST_GUILD_MEMBERS"] = 8] = "REQUEST_GUILD_MEMBERS";
    /** The session has been invalidated. You should reconnect and identify/resume accordingly */
    GatewayOPCodes[GatewayOPCodes["INVALID_SESSION"] = 9] = "INVALID_SESSION";
    /** Sent immediately after connecting, contains the `heartbeat_interval` to use */
    GatewayOPCodes[GatewayOPCodes["HELLO"] = 10] = "HELLO";
    /** Acknowledge a received heartbeat */
    GatewayOPCodes[GatewayOPCodes["HEARTBEAT_ACK"] = 11] = "HEARTBEAT_ACK";
    /** Request soundboard sounds for guilds */
    GatewayOPCodes[GatewayOPCodes["REQUEST_SOUNDBOARD_SOUNDS"] = 31] = "REQUEST_SOUNDBOARD_SOUNDS";
    /** Request extra voice channel fields for a guild */
    GatewayOPCodes[GatewayOPCodes["REQUEST_CHANNEL_INFO"] = 43] = "REQUEST_CHANNEL_INFO";
})(GatewayOPCodes || (exports.GatewayOPCodes = GatewayOPCodes = {}));
var GatewayCloseCodes;
(function (GatewayCloseCodes) {
    /** We're not sure what went wrong. Try reconnecting? */
    GatewayCloseCodes[GatewayCloseCodes["UNKNOWN_ERROR"] = 4000] = "UNKNOWN_ERROR";
    /** You sent an invalid Gateway opcode or an invalid payload for an opcode. Don't do that! */
    GatewayCloseCodes[GatewayCloseCodes["UNKNOWN_OPCODE"] = 4001] = "UNKNOWN_OPCODE";
    /** You sent an invalid payload. Don't do that! */
    GatewayCloseCodes[GatewayCloseCodes["DECODE_ERROR"] = 4002] = "DECODE_ERROR";
    /** You sent us a payload prior to identifying, or this session has been invalidated */
    GatewayCloseCodes[GatewayCloseCodes["NOT_AUTHENTICATED"] = 4003] = "NOT_AUTHENTICATED";
    /** The account token sent with your identify payload is incorrect */
    GatewayCloseCodes[GatewayCloseCodes["AUTHENTICATION_FAILED"] = 4004] = "AUTHENTICATION_FAILED";
    /** You sent more than one identify payload. Don't do that! */
    GatewayCloseCodes[GatewayCloseCodes["ALREADY_AUTHENTICATED"] = 4005] = "ALREADY_AUTHENTICATED";
    /** The sequence sent when resuming the session was invalid. Reconnect and start a new session */
    GatewayCloseCodes[GatewayCloseCodes["INVALID_SEQUENCE"] = 4007] = "INVALID_SEQUENCE";
    /** Woah nelly! You're sending payloads too quickly. Slow it down! You will be disconnected on receiving this */
    GatewayCloseCodes[GatewayCloseCodes["RATE_LIMITED"] = 4008] = "RATE_LIMITED";
    /** Your session timed out. Reconnect and start a new one */
    GatewayCloseCodes[GatewayCloseCodes["SESSION_TIMEOUT"] = 4009] = "SESSION_TIMEOUT";
    /** You sent us an invalid shard when identifying */
    GatewayCloseCodes[GatewayCloseCodes["INVALID_SHARD"] = 4010] = "INVALID_SHARD";
    /** The session would have handled too many guilds—you are required to shard your connection in order to connect */
    GatewayCloseCodes[GatewayCloseCodes["SHARDING_REQUIRED"] = 4011] = "SHARDING_REQUIRED";
    /** You sent an invalid version for the Gateway */
    GatewayCloseCodes[GatewayCloseCodes["INVALID_API_VERSION"] = 4012] = "INVALID_API_VERSION";
    /** You sent an invalid intent for a Gateway intent. You may have incorrectly calculated the bitwise value */
    GatewayCloseCodes[GatewayCloseCodes["INVALID_INTENTS"] = 4013] = "INVALID_INTENTS";
    /** You sent a disallowed intent for a Gateway intent. You may have tried to specify an intent that you have not enabled or are not approved for */
    GatewayCloseCodes[GatewayCloseCodes["DISALLOWED_INTENTS"] = 4014] = "DISALLOWED_INTENTS";
})(GatewayCloseCodes || (exports.GatewayCloseCodes = GatewayCloseCodes = {}));
var VoiceOPCodes;
(function (VoiceOPCodes) {
    /** Start a new voice WebSocket connection */
    VoiceOPCodes[VoiceOPCodes["IDENTIFY"] = 0] = "IDENTIFY";
    /** Select the voice protocol */
    VoiceOPCodes[VoiceOPCodes["SELECT_PROTOCOL"] = 1] = "SELECT_PROTOCOL";
    /** Complete the WebSocket handshake */
    VoiceOPCodes[VoiceOPCodes["READY"] = 2] = "READY";
    /** Keep the WebSocket connection alive */
    VoiceOPCodes[VoiceOPCodes["HEARTBEAT"] = 3] = "HEARTBEAT";
    /** Describe the session */
    VoiceOPCodes[VoiceOPCodes["SESSION_DESCRIPTION"] = 4] = "SESSION_DESCRIPTION";
    /** Indicate which users are speaking */
    VoiceOPCodes[VoiceOPCodes["SPEAKING"] = 5] = "SPEAKING";
    /** Acknowledge a received heartbeat */
    VoiceOPCodes[VoiceOPCodes["HEARTBEAT_ACK"] = 6] = "HEARTBEAT_ACK";
    /** Resume a previous session that was disconnected */
    VoiceOPCodes[VoiceOPCodes["RESUME"] = 7] = "RESUME";
    /** Sent immediately after connecting, contains the `heartbeat_interval` to use */
    VoiceOPCodes[VoiceOPCodes["HELLO"] = 8] = "HELLO";
    /** Response to acknowledging a successful resume */
    VoiceOPCodes[VoiceOPCodes["RESUMED"] = 9] = "RESUMED";
    /** Indicate that clients have connected to the voice channel */
    VoiceOPCodes[VoiceOPCodes["CLIENTS_CONNECT"] = 11] = "CLIENTS_CONNECT";
    /** Indicate that a client has disconnected from the voice channel */
    VoiceOPCodes[VoiceOPCodes["CLIENT_DISCONNECT"] = 13] = "CLIENT_DISCONNECT";
})(VoiceOPCodes || (exports.VoiceOPCodes = VoiceOPCodes = {}));
var VoiceCloseCodes;
(function (VoiceCloseCodes) {
    /** You sent an invalid opcode */
    VoiceCloseCodes[VoiceCloseCodes["UNKNOWN_OPCODE"] = 4001] = "UNKNOWN_OPCODE";
    /** You sent a invalid payload in your identifying to the Gateway */
    VoiceCloseCodes[VoiceCloseCodes["DECODE_ERROR"] = 4002] = "DECODE_ERROR";
    /** You sent a payload before identifying with the Gateway */
    VoiceCloseCodes[VoiceCloseCodes["NOT_AUTHENTICATED"] = 4003] = "NOT_AUTHENTICATED";
    /** The token you sent in your identify payload is incorrect */
    VoiceCloseCodes[VoiceCloseCodes["AUTHENTICATION_FAILED"] = 4004] = "AUTHENTICATION_FAILED";
    /** You sent more than one identify payload. Stahp */
    VoiceCloseCodes[VoiceCloseCodes["ALREADY_AUTHENTICATED"] = 4005] = "ALREADY_AUTHENTICATED";
    /** Your session is no longer valid */
    VoiceCloseCodes[VoiceCloseCodes["INVALID_SESSION"] = 4006] = "INVALID_SESSION";
    /** Your session has timed out */
    VoiceCloseCodes[VoiceCloseCodes["SESSION_TIMEOUT"] = 4009] = "SESSION_TIMEOUT";
    /** We can't find the server you're trying to connect to */
    VoiceCloseCodes[VoiceCloseCodes["SERVER_NOT_FOUND"] = 4011] = "SERVER_NOT_FOUND";
    /** We didn't recognize the protocol you sent */
    VoiceCloseCodes[VoiceCloseCodes["UNKNOWN_PROTOCOL"] = 4012] = "UNKNOWN_PROTOCOL";
    /** Disconnect individual client (you were kicked, the main Gateway session was dropped, etc.). Should not reconnect */
    VoiceCloseCodes[VoiceCloseCodes["DISCONNECTED"] = 4013] = "DISCONNECTED";
    /** The server crashed. Our bad! Try resuming */
    VoiceCloseCodes[VoiceCloseCodes["VOICE_SERVER_CRASHED"] = 4014] = "VOICE_SERVER_CRASHED";
    /** We didn't recognize your encryption */
    VoiceCloseCodes[VoiceCloseCodes["UNKNOWN_ENCRYPTION_MODE"] = 4015] = "UNKNOWN_ENCRYPTION_MODE";
})(VoiceCloseCodes || (exports.VoiceCloseCodes = VoiceCloseCodes = {}));
var HubTypes;
(function (HubTypes) {
    /** Student hub is not categorized as a high school or post-secondary institution */
    HubTypes[HubTypes["DEFAULT"] = 0] = "DEFAULT";
    /** Student hub is for a high school */
    HubTypes[HubTypes["HIGH_SCHOOL"] = 1] = "HIGH_SCHOOL";
    /** Student hub is for a post-secondary institution (college or university) */
    HubTypes[HubTypes["COLLEGE"] = 2] = "COLLEGE";
})(HubTypes || (exports.HubTypes = HubTypes = {}));
var ActivityTypes;
(function (ActivityTypes) {
    ActivityTypes[ActivityTypes["GAME"] = 0] = "GAME";
    ActivityTypes[ActivityTypes["STREAMING"] = 1] = "STREAMING";
    ActivityTypes[ActivityTypes["LISTENING"] = 2] = "LISTENING";
    ActivityTypes[ActivityTypes["WATCHING"] = 3] = "WATCHING";
    ActivityTypes[ActivityTypes["CUSTOM"] = 4] = "CUSTOM";
    ActivityTypes[ActivityTypes["COMPETING"] = 5] = "COMPETING";
    ActivityTypes[ActivityTypes["HANG_STATUS"] = 6] = "HANG_STATUS";
})(ActivityTypes || (exports.ActivityTypes = ActivityTypes = {}));
var ActivityFlags;
(function (ActivityFlags) {
    /** Activity is an instanced game session (a match that will end) */
    ActivityFlags[ActivityFlags["INSTANCE"] = 1] = "INSTANCE";
    /** Activity can be joined by other users */
    ActivityFlags[ActivityFlags["JOIN"] = 2] = "JOIN";
    ActivityFlags[ActivityFlags["SPECTATE"] = 4] = "SPECTATE";
    /** @deprecated Activity requires a request to join */
    ActivityFlags[ActivityFlags["JOIN_REQUEST"] = 8] = "JOIN_REQUEST";
    /** Activity can be synced */
    ActivityFlags[ActivityFlags["SYNC"] = 16] = "SYNC";
    /** Activity can be played */
    ActivityFlags[ActivityFlags["PLAY"] = 32] = "PLAY";
    ActivityFlags[ActivityFlags["PARTY_PRIVACY_FRIENDS_ONLY"] = 64] = "PARTY_PRIVACY_FRIENDS_ONLY";
    /** Activity's party can be joined by users in the same voice channel */
    ActivityFlags[ActivityFlags["PARTY_PRIVACY_VOICE_CHANNEL"] = 128] = "PARTY_PRIVACY_VOICE_CHANNEL";
    /** Activity is embedded within the Discord client */
    ActivityFlags[ActivityFlags["EMBEDDED"] = 256] = "EMBEDDED";
})(ActivityFlags || (exports.ActivityFlags = ActivityFlags = {}));
var ThreadMemberFlags;
(function (ThreadMemberFlags) {
    /** User has interacted with the thread */
    ThreadMemberFlags[ThreadMemberFlags["HAS_INTERACTED"] = 1] = "HAS_INTERACTED";
    /** User receives notifications for all messages */
    ThreadMemberFlags[ThreadMemberFlags["ALL_MESSAGES"] = 2] = "ALL_MESSAGES";
    /** User receives notifications only for messages that @mention them */
    ThreadMemberFlags[ThreadMemberFlags["ONLY_MENTIONS"] = 4] = "ONLY_MENTIONS";
    /** User does not receive any notifications */
    ThreadMemberFlags[ThreadMemberFlags["NO_MESSAGES"] = 8] = "NO_MESSAGES";
})(ThreadMemberFlags || (exports.ThreadMemberFlags = ThreadMemberFlags = {}));
var RoleConnectionMetadataTypes;
(function (RoleConnectionMetadataTypes) {
    /** The metadata value (`integer`) is less than or equal to the guild's configured value (`integer`) */
    RoleConnectionMetadataTypes[RoleConnectionMetadataTypes["INTEGER_LESS_THAN_OR_EQUAL"] = 1] = "INTEGER_LESS_THAN_OR_EQUAL";
    /** The metadata value (`integer`) is greater than or equal to the guild's configured value (`integer`) */
    RoleConnectionMetadataTypes[RoleConnectionMetadataTypes["INTEGER_GREATER_THAN_OR_EQUAL"] = 2] = "INTEGER_GREATER_THAN_OR_EQUAL";
    /** The metadata value (`integer`) is equal to the guild's configured value (`integer`) */
    RoleConnectionMetadataTypes[RoleConnectionMetadataTypes["INTEGER_EQUAL"] = 3] = "INTEGER_EQUAL";
    /** The metadata value (`integer`) is not equal to the guild's configured value (`integer`) */
    RoleConnectionMetadataTypes[RoleConnectionMetadataTypes["INTEGER_NOT_EQUAL"] = 4] = "INTEGER_NOT_EQUAL";
    /** The metadata value (`ISO8601 string`) is less than or equal to the guild's configured value (`integer`; `days before current date`) */
    RoleConnectionMetadataTypes[RoleConnectionMetadataTypes["DATETIME_LESS_THAN_OR_EQUAL"] = 5] = "DATETIME_LESS_THAN_OR_EQUAL";
    /** The metadata value (`ISO8601 string`) is greater than or equal to the guild's configured value (`integer`; `days before current date`) */
    RoleConnectionMetadataTypes[RoleConnectionMetadataTypes["DATETIME_GREATER_THAN_OR_EQUAL"] = 6] = "DATETIME_GREATER_THAN_OR_EQUAL";
    /** The metadata value (`integer`) is equal to the guild's configured value (`integer`; `1`) */
    RoleConnectionMetadataTypes[RoleConnectionMetadataTypes["BOOLEAN_EQUAL"] = 7] = "BOOLEAN_EQUAL";
    /** The metadata value (`integer`) is not equal to the guild's configured value (`integer`; `1`) */
    RoleConnectionMetadataTypes[RoleConnectionMetadataTypes["BOOLEAN_NOT_EQUAL"] = 8] = "BOOLEAN_NOT_EQUAL";
})(RoleConnectionMetadataTypes || (exports.RoleConnectionMetadataTypes = RoleConnectionMetadataTypes = {}));
var GuildMemberFlags;
(function (GuildMemberFlags) {
    /** Guild member has left and rejoined the guild */
    GuildMemberFlags[GuildMemberFlags["DID_REJOIN"] = 1] = "DID_REJOIN";
    /** Guild member has completed onboarding */
    GuildMemberFlags[GuildMemberFlags["COMPLETED_ONBOARDING"] = 2] = "COMPLETED_ONBOARDING";
    /** Guild member bypasses guild verification requirements and member verification */
    GuildMemberFlags[GuildMemberFlags["BYPASSES_VERIFICATION"] = 4] = "BYPASSES_VERIFICATION";
    /** Guild member has started onboarding */
    GuildMemberFlags[GuildMemberFlags["STARTED_ONBOARDING"] = 8] = "STARTED_ONBOARDING";
    /** Guild member is a guest and not a true member */
    GuildMemberFlags[GuildMemberFlags["IS_GUEST"] = 16] = "IS_GUEST";
    /** Guild member has started the new member actions in the server guide */
    GuildMemberFlags[GuildMemberFlags["STARTED_HOME_ACTIONS"] = 32] = "STARTED_HOME_ACTIONS";
    /** Guild member has completed all of the new member actions in the server guide */
    GuildMemberFlags[GuildMemberFlags["COMPLETED_HOME_ACTIONS"] = 64] = "COMPLETED_HOME_ACTIONS";
    GuildMemberFlags[GuildMemberFlags["AUTOMOD_QUARANTINED_USERNAME_OR_GUILD_NICKNAME"] = 128] = "AUTOMOD_QUARANTINED_USERNAME_OR_GUILD_NICKNAME";
    /** @deprecated Guild member has been indefinitely quarantined by an AutoMod Rule for their bio */
    GuildMemberFlags[GuildMemberFlags["AUTOMOD_QUARANTINED_BIO"] = 256] = "AUTOMOD_QUARANTINED_BIO";
    /** Guild member has acknowledged the DM privacy settings upsell modal */
    GuildMemberFlags[GuildMemberFlags["DM_SETTINGS_UPSELL_ACKNOWLEDGED"] = 512] = "DM_SETTINGS_UPSELL_ACKNOWLEDGED";
    GuildMemberFlags[GuildMemberFlags["AUTOMOD_QUARANTINED_CLAN_TAG"] = 1024] = "AUTOMOD_QUARANTINED_CLAN_TAG";
})(GuildMemberFlags || (exports.GuildMemberFlags = GuildMemberFlags = {}));
var OnboardingPromptTypes;
(function (OnboardingPromptTypes) {
    /** Prompt offers multiple options to select from */
    OnboardingPromptTypes[OnboardingPromptTypes["MULTIPLE_CHOICE"] = 0] = "MULTIPLE_CHOICE";
    /** Prompt offers a dropdown menu to select from */
    OnboardingPromptTypes[OnboardingPromptTypes["DROPDOWN"] = 1] = "DROPDOWN";
})(OnboardingPromptTypes || (exports.OnboardingPromptTypes = OnboardingPromptTypes = {}));
var AnimationTypes;
(function (AnimationTypes) {
    /** Premium animation type. */
    AnimationTypes[AnimationTypes["PREMIUM"] = 0] = "PREMIUM";
    /** Basic animation type. */
    AnimationTypes[AnimationTypes["BASIC"] = 1] = "BASIC";
})(AnimationTypes || (exports.AnimationTypes = AnimationTypes = {}));
var OnboardingModes;
(function (OnboardingModes) {
    OnboardingModes[OnboardingModes["DEFAULT"] = 0] = "DEFAULT";
    OnboardingModes[OnboardingModes["ADVANCED"] = 1] = "ADVANCED";
})(OnboardingModes || (exports.OnboardingModes = OnboardingModes = {}));
var InviteFlags;
(function (InviteFlags) {
    /** Invite grants one-time access to a voice channel in the guild */
    InviteFlags[InviteFlags["IS_GUEST_INVITE"] = 1] = "IS_GUEST_INVITE";
})(InviteFlags || (exports.InviteFlags = InviteFlags = {}));
var ReactionType;
(function (ReactionType) {
    /** A normal reaction */
    ReactionType[ReactionType["NORMAL"] = 0] = "NORMAL";
    ReactionType[ReactionType["SUPER"] = 1] = "SUPER";
})(ReactionType || (exports.ReactionType = ReactionType = {}));
var AttachmentFlags;
(function (AttachmentFlags) {
    /** Attachment is a clipped recording of a stream */
    AttachmentFlags[AttachmentFlags["IS_CLIP"] = 1] = "IS_CLIP";
    /** Attachment is a thumbnail */
    AttachmentFlags[AttachmentFlags["IS_THUMBNAIL"] = 2] = "IS_THUMBNAIL";
    /** Attachment has been remixed */
    AttachmentFlags[AttachmentFlags["IS_REMIX"] = 4] = "IS_REMIX";
    /** Attachment is a spoiler */
    AttachmentFlags[AttachmentFlags["IS_SPOILER"] = 8] = "IS_SPOILER";
    /** @deprecated Use `CONTAINS_EXPLICIT_CONTENT`. This will be removed in `1.17.0` */
    AttachmentFlags[AttachmentFlags["CONTAINS_EXPLICIT_MEDIA"] = 16] = "CONTAINS_EXPLICIT_MEDIA";
    /** Attachment was flagged as explicit by Discord's content scanning */
    AttachmentFlags[AttachmentFlags["CONTAINS_EXPLICIT_CONTENT"] = 16] = "CONTAINS_EXPLICIT_CONTENT";
    /** Attachment is an animated image */
    AttachmentFlags[AttachmentFlags["IS_ANIMATED"] = 32] = "IS_ANIMATED";
    /** Attachment was flagged as gore by Discord's content scanning */
    AttachmentFlags[AttachmentFlags["CONTAINS_GORE_CONTENT"] = 64] = "CONTAINS_GORE_CONTENT";
    /** Attachment was flagged as self-harm by Discord's content scanning */
    AttachmentFlags[AttachmentFlags["CONTAINS_SELF_HARM_CONTENT"] = 128] = "CONTAINS_SELF_HARM_CONTENT";
})(AttachmentFlags || (exports.AttachmentFlags = AttachmentFlags = {}));
var SKUTypes;
(function (SKUTypes) {
    /** Primary durable item */
    SKUTypes[SKUTypes["DURABLE_PRIMARY"] = 1] = "DURABLE_PRIMARY";
    /** Durable item */
    SKUTypes[SKUTypes["DURABLE"] = 2] = "DURABLE";
    /** Consumable item */
    SKUTypes[SKUTypes["CONSUMABLE"] = 3] = "CONSUMABLE";
    /** Bundle of items */
    SKUTypes[SKUTypes["BUNDLE"] = 4] = "BUNDLE";
    /** Subscription item */
    SKUTypes[SKUTypes["SUBSCRIPTION"] = 5] = "SUBSCRIPTION";
    /** Group of subscription items */
    SKUTypes[SKUTypes["SUBSCRIPTION_GROUP"] = 6] = "SUBSCRIPTION_GROUP";
})(SKUTypes || (exports.SKUTypes = SKUTypes = {}));
var SKUFlags;
(function (SKUFlags) {
    /** SKU is available for free to premium users */
    SKUFlags[SKUFlags["PREMIUM_PURCHASE"] = 1] = "PREMIUM_PURCHASE";
    /** SKU has free content for premium users */
    SKUFlags[SKUFlags["HAS_FREE_PREMIUM_CONTENT"] = 2] = "HAS_FREE_PREMIUM_CONTENT";
    /** SKU is available for purchase */
    SKUFlags[SKUFlags["AVAILABLE"] = 4] = "AVAILABLE";
    /** SKU is available for free to premium users and purchasable normally */
    SKUFlags[SKUFlags["PREMIUM_AND_DISTRIBUTION"] = 8] = "PREMIUM_AND_DISTRIBUTION";
    SKUFlags[SKUFlags["STICKER_PACK"] = 16] = "STICKER_PACK";
    /** SKU is a guild role subscription or ticketed event */
    SKUFlags[SKUFlags["GUILD_ROLE"] = 32] = "GUILD_ROLE";
    /** SKU is a giftable Discord premium subscription */
    SKUFlags[SKUFlags["AVAILABLE_FOR_SUBSCRIPTION_GIFTING"] = 64] = "AVAILABLE_FOR_SUBSCRIPTION_GIFTING";
    /** SKU is an application subscription for guilds */
    SKUFlags[SKUFlags["APPLICATION_GUILD_SUBSCRIPTION"] = 128] = "APPLICATION_GUILD_SUBSCRIPTION";
    SKUFlags[SKUFlags["GUILD_SUBSCRIPTION"] = 128] = "GUILD_SUBSCRIPTION";
    /** SKU is an application subscription for users */
    SKUFlags[SKUFlags["APPLICATION_USER_SUBSCRIPTION"] = 256] = "APPLICATION_USER_SUBSCRIPTION";
    SKUFlags[SKUFlags["USER_SUBSCRIPTION"] = 256] = "USER_SUBSCRIPTION";
})(SKUFlags || (exports.SKUFlags = SKUFlags = {}));
var EntitlementTypes;
(function (EntitlementTypes) {
    /** Entitlement was purchased by a user */
    EntitlementTypes[EntitlementTypes["PURCHASE"] = 1] = "PURCHASE";
    /** Entitlement is for a premium (Nitro) subscription */
    EntitlementTypes[EntitlementTypes["PREMIUM_SUBSCRIPTION"] = 2] = "PREMIUM_SUBSCRIPTION";
    /** Entitlement was gifted by a developer */
    EntitlementTypes[EntitlementTypes["DEVELOPER_GIFT"] = 3] = "DEVELOPER_GIFT";
    /** Entitlement was purchased by a developer in application test mode */
    EntitlementTypes[EntitlementTypes["TEST_MODE_PURCHASE"] = 4] = "TEST_MODE_PURCHASE";
    /** Entitlement was granted when the SKU was free */
    EntitlementTypes[EntitlementTypes["FREE_PURCHASE"] = 5] = "FREE_PURCHASE";
    /** Entitlement was gifted by another user */
    EntitlementTypes[EntitlementTypes["USER_GIFT"] = 6] = "USER_GIFT";
    /** Entitlement was claimed for free via a premium subscription */
    EntitlementTypes[EntitlementTypes["PREMIUM_PURCHASE"] = 7] = "PREMIUM_PURCHASE";
    /** Entitlement is for an application subscription */
    EntitlementTypes[EntitlementTypes["APPLICATION_SUBSCRIPTION"] = 8] = "APPLICATION_SUBSCRIPTION";
})(EntitlementTypes || (exports.EntitlementTypes = EntitlementTypes = {}));
var EntitlementOwnerTypes;
(function (EntitlementOwnerTypes) {
    /** Entitlement is for a guild */
    EntitlementOwnerTypes[EntitlementOwnerTypes["GUILD"] = 1] = "GUILD";
    /** Entitlement is for a user */
    EntitlementOwnerTypes[EntitlementOwnerTypes["USER"] = 2] = "USER";
})(EntitlementOwnerTypes || (exports.EntitlementOwnerTypes = EntitlementOwnerTypes = {}));
var SKUAccessTypes;
(function (SKUAccessTypes) {
    SKUAccessTypes[SKUAccessTypes["PUBLIC"] = 1] = "PUBLIC";
})(SKUAccessTypes || (exports.SKUAccessTypes = SKUAccessTypes = {}));
var SubscriptionStatuses;
(function (SubscriptionStatuses) {
    /** Subscription is active */
    SubscriptionStatuses[SubscriptionStatuses["ACTIVE"] = 0] = "ACTIVE";
    SubscriptionStatuses[SubscriptionStatuses["INACTIVE"] = 1] = "INACTIVE";
    SubscriptionStatuses[SubscriptionStatuses["ENDING"] = 2] = "ENDING";
})(SubscriptionStatuses || (exports.SubscriptionStatuses = SubscriptionStatuses = {}));
var PollLayoutType;
(function (PollLayoutType) {
    /** The default layout type */
    PollLayoutType[PollLayoutType["DEFAULT"] = 1] = "DEFAULT";
})(PollLayoutType || (exports.PollLayoutType = PollLayoutType = {}));
var ApplicationMonetizationState;
(function (ApplicationMonetizationState) {
    /** This application does not have monetization set up */
    ApplicationMonetizationState[ApplicationMonetizationState["NONE"] = 1] = "NONE";
    /** This application has monetization set up */
    ApplicationMonetizationState[ApplicationMonetizationState["ENABLED"] = 2] = "ENABLED";
    /** This application has been blocked from monetizing */
    ApplicationMonetizationState[ApplicationMonetizationState["BLOCKED"] = 3] = "BLOCKED";
})(ApplicationMonetizationState || (exports.ApplicationMonetizationState = ApplicationMonetizationState = {}));
var ApplicationDiscoverabilityState;
(function (ApplicationDiscoverabilityState) {
    /** This application is ineligible for the application directory */
    ApplicationDiscoverabilityState[ApplicationDiscoverabilityState["INELIGIBLE"] = 1] = "INELIGIBLE";
    /** This application is not listed in the application directory */
    ApplicationDiscoverabilityState[ApplicationDiscoverabilityState["NOT_DISCOVERABLE"] = 2] = "NOT_DISCOVERABLE";
    /** This application is listed in the application directory */
    ApplicationDiscoverabilityState[ApplicationDiscoverabilityState["DISCOVERABLE"] = 3] = "DISCOVERABLE";
    ApplicationDiscoverabilityState[ApplicationDiscoverabilityState["FEATURABLE"] = 4] = "FEATURABLE";
    /** This application has been blocked from appearing in the application directory */
    ApplicationDiscoverabilityState[ApplicationDiscoverabilityState["BLOCKED"] = 5] = "BLOCKED";
})(ApplicationDiscoverabilityState || (exports.ApplicationDiscoverabilityState = ApplicationDiscoverabilityState = {}));
var ApplicationDiscoveryEligibilityFlags;
(function (ApplicationDiscoveryEligibilityFlags) {
    /** Application is verified */
    ApplicationDiscoveryEligibilityFlags[ApplicationDiscoveryEligibilityFlags["VERIFIED"] = 1] = "VERIFIED";
    /** Application has at least one tag set */
    ApplicationDiscoveryEligibilityFlags[ApplicationDiscoveryEligibilityFlags["TAG"] = 2] = "TAG";
    /** Application has a description */
    ApplicationDiscoveryEligibilityFlags[ApplicationDiscoveryEligibilityFlags["DESCRIPTION"] = 4] = "DESCRIPTION";
    /** Application has terms of service set */
    ApplicationDiscoveryEligibilityFlags[ApplicationDiscoveryEligibilityFlags["TERMS_OF_SERVICE"] = 8] = "TERMS_OF_SERVICE";
    /** Application has a privacy policy set */
    ApplicationDiscoveryEligibilityFlags[ApplicationDiscoveryEligibilityFlags["PRIVACY_POLICY"] = 16] = "PRIVACY_POLICY";
    /** Application has a custom install URL or install parameters */
    ApplicationDiscoveryEligibilityFlags[ApplicationDiscoveryEligibilityFlags["INSTALL_PARAMS"] = 32] = "INSTALL_PARAMS";
    /** Application's name is safe for work */
    ApplicationDiscoveryEligibilityFlags[ApplicationDiscoveryEligibilityFlags["SAFE_NAME"] = 64] = "SAFE_NAME";
    /** Application's description is safe for work */
    ApplicationDiscoveryEligibilityFlags[ApplicationDiscoveryEligibilityFlags["SAFE_DESCRIPTION"] = 128] = "SAFE_DESCRIPTION";
    /** Application has the message content intent approved or utilizes application commands */
    ApplicationDiscoveryEligibilityFlags[ApplicationDiscoveryEligibilityFlags["APPROVED_COMMANDS"] = 256] = "APPROVED_COMMANDS";
    /** Application has a support guild set */
    ApplicationDiscoveryEligibilityFlags[ApplicationDiscoveryEligibilityFlags["SUPPORT_GUILD"] = 512] = "SUPPORT_GUILD";
    /** Application's commands are safe for work */
    ApplicationDiscoveryEligibilityFlags[ApplicationDiscoveryEligibilityFlags["SAFE_COMMANDS"] = 1024] = "SAFE_COMMANDS";
    /** Application's owner has MFA enabled */
    ApplicationDiscoveryEligibilityFlags[ApplicationDiscoveryEligibilityFlags["MFA"] = 2048] = "MFA";
    /** Application's directory long description is safe for work */
    ApplicationDiscoveryEligibilityFlags[ApplicationDiscoveryEligibilityFlags["SAFE_DIRECTORY_OVERVIEW"] = 4096] = "SAFE_DIRECTORY_OVERVIEW";
    /** Application has at least one supported locale set */
    ApplicationDiscoveryEligibilityFlags[ApplicationDiscoveryEligibilityFlags["SUPPORTED_LOCALES"] = 8192] = "SUPPORTED_LOCALES";
    /** Application's directory short description is safe for work */
    ApplicationDiscoveryEligibilityFlags[ApplicationDiscoveryEligibilityFlags["SAFE_SHORT_DESCRIPTION"] = 16384] = "SAFE_SHORT_DESCRIPTION";
    /** Application's role connections metadata is safe for work */
    ApplicationDiscoveryEligibilityFlags[ApplicationDiscoveryEligibilityFlags["SAFE_ROLE_CONNECTIONS"] = 32768] = "SAFE_ROLE_CONNECTIONS";
})(ApplicationDiscoveryEligibilityFlags || (exports.ApplicationDiscoveryEligibilityFlags = ApplicationDiscoveryEligibilityFlags = {}));
var ApplicationExplicitContentFilterLevel;
(function (ApplicationExplicitContentFilterLevel) {
    ApplicationExplicitContentFilterLevel[ApplicationExplicitContentFilterLevel["DISABLED"] = 0] = "DISABLED";
    ApplicationExplicitContentFilterLevel[ApplicationExplicitContentFilterLevel["ENABLED"] = 1] = "ENABLED";
})(ApplicationExplicitContentFilterLevel || (exports.ApplicationExplicitContentFilterLevel = ApplicationExplicitContentFilterLevel = {}));
var ApplicationInteractionsVersion;
(function (ApplicationInteractionsVersion) {
    /** Only Interaction Create events are sent as documented (default) */
    ApplicationInteractionsVersion[ApplicationInteractionsVersion["VERSION_1"] = 1] = "VERSION_1";
    /** A selection of chosen events are sent */
    ApplicationInteractionsVersion[ApplicationInteractionsVersion["VERSION_2"] = 2] = "VERSION_2";
})(ApplicationInteractionsVersion || (exports.ApplicationInteractionsVersion = ApplicationInteractionsVersion = {}));
var ApplicationMonetizationEligibilityFlags;
(function (ApplicationMonetizationEligibilityFlags) {
    /** Application is verified */
    ApplicationMonetizationEligibilityFlags[ApplicationMonetizationEligibilityFlags["VERIFIED"] = 1] = "VERIFIED";
    /** Application is owned by a team */
    ApplicationMonetizationEligibilityFlags[ApplicationMonetizationEligibilityFlags["HAS_TEAM"] = 2] = "HAS_TEAM";
    /** Application has the message content intent approved or utilizes application commands */
    ApplicationMonetizationEligibilityFlags[ApplicationMonetizationEligibilityFlags["APPROVED_COMMANDS"] = 4] = "APPROVED_COMMANDS";
    /** Application has terms of service set */
    ApplicationMonetizationEligibilityFlags[ApplicationMonetizationEligibilityFlags["TERMS_OF_SERVICE"] = 8] = "TERMS_OF_SERVICE";
    /** Application has a privacy policy set */
    ApplicationMonetizationEligibilityFlags[ApplicationMonetizationEligibilityFlags["PRIVACY_POLICY"] = 16] = "PRIVACY_POLICY";
    /** Application's name is safe for work */
    ApplicationMonetizationEligibilityFlags[ApplicationMonetizationEligibilityFlags["SAFE_NAME"] = 32] = "SAFE_NAME";
    /** Application's description is safe for work */
    ApplicationMonetizationEligibilityFlags[ApplicationMonetizationEligibilityFlags["SAFE_DESCRIPTION"] = 64] = "SAFE_DESCRIPTION";
    /** Application's role connections metadata is safe for work */
    ApplicationMonetizationEligibilityFlags[ApplicationMonetizationEligibilityFlags["SAFE_ROLE_CONNECTIONS"] = 128] = "SAFE_ROLE_CONNECTIONS";
    /** Application is not quarantined */
    ApplicationMonetizationEligibilityFlags[ApplicationMonetizationEligibilityFlags["NOT_QUARANTINED"] = 512] = "NOT_QUARANTINED";
    /** User's locale is supported by monetization */
    ApplicationMonetizationEligibilityFlags[ApplicationMonetizationEligibilityFlags["USER_LOCALE_SUPPORTED"] = 1024] = "USER_LOCALE_SUPPORTED";
    /** User is old enough to use monetization */
    ApplicationMonetizationEligibilityFlags[ApplicationMonetizationEligibilityFlags["USER_AGE_SUPPORTED"] = 2048] = "USER_AGE_SUPPORTED";
    /** User has a date of birth defined on their account */
    ApplicationMonetizationEligibilityFlags[ApplicationMonetizationEligibilityFlags["USER_DATE_OF_BIRTH_DEFINED"] = 4096] = "USER_DATE_OF_BIRTH_DEFINED";
    /** User has MFA enabled */
    ApplicationMonetizationEligibilityFlags[ApplicationMonetizationEligibilityFlags["USER_MFA_ENABLED"] = 8192] = "USER_MFA_ENABLED";
    /** User's email is verified */
    ApplicationMonetizationEligibilityFlags[ApplicationMonetizationEligibilityFlags["USER_EMAIL_VERIFIED"] = 16384] = "USER_EMAIL_VERIFIED";
    /** All members of the team that owns the application have verified emails */
    ApplicationMonetizationEligibilityFlags[ApplicationMonetizationEligibilityFlags["TEAM_MEMBERS_EMAIL_VERIFIED"] = 32768] = "TEAM_MEMBERS_EMAIL_VERIFIED";
    /** All members of the team that owns the application have MFA enabled */
    ApplicationMonetizationEligibilityFlags[ApplicationMonetizationEligibilityFlags["TEAM_MEMBERS_MFA_ENABLED"] = 65536] = "TEAM_MEMBERS_MFA_ENABLED";
    /** This application has no issues blocking monetization */
    ApplicationMonetizationEligibilityFlags[ApplicationMonetizationEligibilityFlags["NO_BLOCKING_ISSUES"] = 131072] = "NO_BLOCKING_ISSUES";
    /** Owning team has a valid payout status */
    ApplicationMonetizationEligibilityFlags[ApplicationMonetizationEligibilityFlags["VALID_PAYOUT_STATUS"] = 262144] = "VALID_PAYOUT_STATUS";
})(ApplicationMonetizationEligibilityFlags || (exports.ApplicationMonetizationEligibilityFlags = ApplicationMonetizationEligibilityFlags = {}));
var RPCApplicationState;
(function (RPCApplicationState) {
    /** This application does not have access to RPC */
    RPCApplicationState[RPCApplicationState["DISABLED"] = 0] = "DISABLED";
    /** This application has not yet been applied for RPC access */
    RPCApplicationState[RPCApplicationState["UNSUBMITTED"] = 1] = "UNSUBMITTED";
    /** This application has submitted a RPC access request */
    RPCApplicationState[RPCApplicationState["SUBMITTED"] = 2] = "SUBMITTED";
    /** This application has been approved for RPC access */
    RPCApplicationState[RPCApplicationState["APPROVED"] = 3] = "APPROVED";
    /** This application has been rejected from RPC access */
    RPCApplicationState[RPCApplicationState["REJECTED"] = 4] = "REJECTED";
})(RPCApplicationState || (exports.RPCApplicationState = RPCApplicationState = {}));
var StoreApplicationState;
(function (StoreApplicationState) {
    /** This application does not have a commerce license */
    StoreApplicationState[StoreApplicationState["NONE"] = 1] = "NONE";
    /** This application has a commerce license but has not yet submitted a store approval request */
    StoreApplicationState[StoreApplicationState["PAID"] = 2] = "PAID";
    /** This application has submitted a store approval request */
    StoreApplicationState[StoreApplicationState["SUBMITTED"] = 3] = "SUBMITTED";
    /** This application has been approved for the store */
    StoreApplicationState[StoreApplicationState["APPROVED"] = 4] = "APPROVED";
    /** This application has been rejected from the store */
    StoreApplicationState[StoreApplicationState["REJECTED"] = 5] = "REJECTED";
})(StoreApplicationState || (exports.StoreApplicationState = StoreApplicationState = {}));
var ApplicationVerificationState;
(function (ApplicationVerificationState) {
    /** This application is ineligible for verification */
    ApplicationVerificationState[ApplicationVerificationState["INELIGIBLE"] = 1] = "INELIGIBLE";
    /** This application has not yet been applied for verification */
    ApplicationVerificationState[ApplicationVerificationState["UNSUBMITTED"] = 2] = "UNSUBMITTED";
    /** This application has submitted a verification request */
    ApplicationVerificationState[ApplicationVerificationState["SUBMITTED"] = 3] = "SUBMITTED";
    ApplicationVerificationState[ApplicationVerificationState["SUCCEEDED"] = 4] = "SUCCEEDED";
})(ApplicationVerificationState || (exports.ApplicationVerificationState = ApplicationVerificationState = {}));
var RoleFlags;
(function (RoleFlags) {
    /** Role is part of an onboarding prompt option */
    RoleFlags[RoleFlags["IN_PROMPT"] = 1] = "IN_PROMPT";
})(RoleFlags || (exports.RoleFlags = RoleFlags = {}));
var MemberSearchSortType;
(function (MemberSearchSortType) {
    /** Sort by when the user joined the guild descending (default) */
    MemberSearchSortType[MemberSearchSortType["JOINED_AT_DESC"] = 1] = "JOINED_AT_DESC";
    /** Sort by when the user joined the guild ascending */
    MemberSearchSortType[MemberSearchSortType["JOINED_AT_ASC"] = 2] = "JOINED_AT_ASC";
    /** Sort by when the user joined Discord descending */
    MemberSearchSortType[MemberSearchSortType["USER_ID_DESC"] = 3] = "USER_ID_DESC";
    /** Sort by when the user joined Discord ascending */
    MemberSearchSortType[MemberSearchSortType["USER_ID_ASC"] = 4] = "USER_ID_ASC";
})(MemberSearchSortType || (exports.MemberSearchSortType = MemberSearchSortType = {}));
var MemberJoinSourceType;
(function (MemberJoinSourceType) {
    /** The user joined the guild through an unknown source */
    MemberJoinSourceType[MemberJoinSourceType["UNSPECIFIED"] = 0] = "UNSPECIFIED";
    /** The user was added to the guild by a bot using the `guilds.join` OAuth2 scope */
    MemberJoinSourceType[MemberJoinSourceType["BOT"] = 1] = "BOT";
    /** The user was added to the guild by an integration (e.g. Twitch) */
    MemberJoinSourceType[MemberJoinSourceType["INTEGRATION"] = 2] = "INTEGRATION";
    /** The user joined the guild through guild discovery */
    MemberJoinSourceType[MemberJoinSourceType["DISCOVERY"] = 3] = "DISCOVERY";
    /** The user joined the guild through a student hub */
    MemberJoinSourceType[MemberJoinSourceType["HUB"] = 4] = "HUB";
    /** The user joined the guild through an invite */
    MemberJoinSourceType[MemberJoinSourceType["INVITE"] = 5] = "INVITE";
    /** The user joined the guild through a vanity URL */
    MemberJoinSourceType[MemberJoinSourceType["VANITY_URL"] = 6] = "VANITY_URL";
    /** The user was accepted into the guild after applying for membership */
    MemberJoinSourceType[MemberJoinSourceType["MANUAL_MEMBER_VERIFICATION"] = 7] = "MANUAL_MEMBER_VERIFICATION";
})(MemberJoinSourceType || (exports.MemberJoinSourceType = MemberJoinSourceType = {}));
var ActivityLocationKind;
(function (ActivityLocationKind) {
    ActivityLocationKind["GUILD_CHANNEL"] = "gc";
    ActivityLocationKind["PRIVATE_CHANNEL"] = "pc";
})(ActivityLocationKind || (exports.ActivityLocationKind = ActivityLocationKind = {}));
var ApplicationEventWebhookStatus;
(function (ApplicationEventWebhookStatus) {
    /** Event webhooks are disabled */
    ApplicationEventWebhookStatus[ApplicationEventWebhookStatus["DISABLED"] = 1] = "DISABLED";
    /** Event webhooks are enabled */
    ApplicationEventWebhookStatus[ApplicationEventWebhookStatus["ENABLED"] = 2] = "ENABLED";
    ApplicationEventWebhookStatus[ApplicationEventWebhookStatus["DISABLED_BY_DISCORD"] = 3] = "DISABLED_BY_DISCORD";
})(ApplicationEventWebhookStatus || (exports.ApplicationEventWebhookStatus = ApplicationEventWebhookStatus = {}));
exports.ApplicationEventWebhookEventTypes = [
    "APPLICATION_AUTHORIZED",
    "APPLICATION_DEAUTHORIZED",
    "ENTITLEMENT_CREATE",
    "QUEST_USER_ENROLLMENT",
];
var EmbedFlags;
(function (EmbedFlags) {
    /** @deprecated Use `CONTAINS_EXPLICIT_CONTENT`. This will be removed in `1.17.0` */
    EmbedFlags[EmbedFlags["CONTAINS_EXPLICIT_MEDIA"] = 16] = "CONTAINS_EXPLICIT_MEDIA";
    /** Embed's media was flagged as explicit by Discord's content scanning */
    EmbedFlags[EmbedFlags["CONTAINS_EXPLICIT_CONTENT"] = 16] = "CONTAINS_EXPLICIT_CONTENT";
    /** Embed is a fallback for a reply to an activity card */
    EmbedFlags[EmbedFlags["IS_CONTENT_INVENTORY_ENTRY"] = 32] = "IS_CONTENT_INVENTORY_ENTRY";
    /** Embed's media was flagged as gore by Discord's content scanning */
    EmbedFlags[EmbedFlags["CONTAINS_GORE_CONTENT"] = 64] = "CONTAINS_GORE_CONTENT";
    /** Embed's media was flagged as self-harm by Discord's content scanning */
    EmbedFlags[EmbedFlags["CONTAINS_SELF_HARM_CONTENT"] = 128] = "CONTAINS_SELF_HARM_CONTENT";
})(EmbedFlags || (exports.EmbedFlags = EmbedFlags = {}));
var EmbedMediaFlags;
(function (EmbedMediaFlags) {
    EmbedMediaFlags[EmbedMediaFlags["IS_ANIMATED"] = 32] = "IS_ANIMATED";
})(EmbedMediaFlags || (exports.EmbedMediaFlags = EmbedMediaFlags = {}));
var UnfurledMediaItemFlags;
(function (UnfurledMediaItemFlags) {
    /** Media is an animated image */
    UnfurledMediaItemFlags[UnfurledMediaItemFlags["IS_ANIMATED"] = 1] = "IS_ANIMATED";
})(UnfurledMediaItemFlags || (exports.UnfurledMediaItemFlags = UnfurledMediaItemFlags = {}));
var ContentScanMetadataFlags;
(function (ContentScanMetadataFlags) {
    /** Media was flagged as explicit by Discord's content scanning */
    ContentScanMetadataFlags[ContentScanMetadataFlags["IS_EXPLICIT_CONTENT"] = 1] = "IS_EXPLICIT_CONTENT";
    /** Media was flagged as gore by Discord's content scanning */
    ContentScanMetadataFlags[ContentScanMetadataFlags["IS_GORE_CONTENT"] = 2] = "IS_GORE_CONTENT";
    /** Media was flagged as self-harm by Discord's content scanning */
    ContentScanMetadataFlags[ContentScanMetadataFlags["IS_SELF_HARM_CONTENT"] = 4] = "IS_SELF_HARM_CONTENT";
})(ContentScanMetadataFlags || (exports.ContentScanMetadataFlags = ContentScanMetadataFlags = {}));
var SeparatorSpacingSize;
(function (SeparatorSpacingSize) {
    /** 8px gap between elements, 16px with divider hidden */
    SeparatorSpacingSize[SeparatorSpacingSize["SMALL"] = 1] = "SMALL";
    /** 16px gap between elements, 32px with divider hidden */
    SeparatorSpacingSize[SeparatorSpacingSize["LARGE"] = 2] = "LARGE";
})(SeparatorSpacingSize || (exports.SeparatorSpacingSize = SeparatorSpacingSize = {}));
var CheckpointVersions;
(function (CheckpointVersions) {
    CheckpointVersions[CheckpointVersions["V2025"] = 0] = "V2025";
    CheckpointVersions[CheckpointVersions["V2026"] = 1] = "V2026";
})(CheckpointVersions || (exports.CheckpointVersions = CheckpointVersions = {}));
var CheckpointCardColorPalettes;
(function (CheckpointCardColorPalettes) {
    CheckpointCardColorPalettes[CheckpointCardColorPalettes["NONE"] = 0] = "NONE";
    CheckpointCardColorPalettes[CheckpointCardColorPalettes["CYAN"] = 1] = "CYAN";
    CheckpointCardColorPalettes[CheckpointCardColorPalettes["PURPLE"] = 2] = "PURPLE";
    CheckpointCardColorPalettes[CheckpointCardColorPalettes["PINK"] = 3] = "PINK";
    CheckpointCardColorPalettes[CheckpointCardColorPalettes["GREEN"] = 4] = "GREEN";
    CheckpointCardColorPalettes[CheckpointCardColorPalettes["RED"] = 5] = "RED";
    CheckpointCardColorPalettes[CheckpointCardColorPalettes["YELLOW"] = 6] = "YELLOW";
})(CheckpointCardColorPalettes || (exports.CheckpointCardColorPalettes = CheckpointCardColorPalettes = {}));
var CheckpointCharacterAuras;
(function (CheckpointCharacterAuras) {
    CheckpointCharacterAuras[CheckpointCharacterAuras["NONE"] = 0] = "NONE";
    CheckpointCharacterAuras[CheckpointCharacterAuras["BLAZE"] = 1] = "BLAZE";
    CheckpointCharacterAuras[CheckpointCharacterAuras["BLOSSOM"] = 2] = "BLOSSOM";
    CheckpointCharacterAuras[CheckpointCharacterAuras["PRISM"] = 3] = "PRISM";
    CheckpointCharacterAuras[CheckpointCharacterAuras["SHOCK"] = 4] = "SHOCK";
    CheckpointCharacterAuras[CheckpointCharacterAuras["FATED"] = 5] = "FATED";
    CheckpointCharacterAuras[CheckpointCharacterAuras["LUSTER"] = 6] = "LUSTER";
    CheckpointCharacterAuras[CheckpointCharacterAuras["BUBBLES"] = 7] = "BUBBLES";
    CheckpointCharacterAuras[CheckpointCharacterAuras["SPOOKY"] = 8] = "SPOOKY";
    CheckpointCharacterAuras[CheckpointCharacterAuras["CURSED"] = 9] = "CURSED";
    CheckpointCharacterAuras[CheckpointCharacterAuras["MAGNETIC"] = 10] = "MAGNETIC";
    CheckpointCharacterAuras[CheckpointCharacterAuras["RADIOACTIVE"] = 11] = "RADIOACTIVE";
    CheckpointCharacterAuras[CheckpointCharacterAuras["ELEMENTAL"] = 12] = "ELEMENTAL";
    CheckpointCharacterAuras[CheckpointCharacterAuras["SHIMMER"] = 13] = "SHIMMER";
    CheckpointCharacterAuras[CheckpointCharacterAuras["WITCHY"] = 14] = "WITCHY";
})(CheckpointCharacterAuras || (exports.CheckpointCharacterAuras = CheckpointCharacterAuras = {}));
var CheckpointCharacterBases;
(function (CheckpointCharacterBases) {
    CheckpointCharacterBases[CheckpointCharacterBases["ICY"] = 1] = "ICY";
    CheckpointCharacterBases[CheckpointCharacterBases["CRIMSON"] = 2] = "CRIMSON";
    CheckpointCharacterBases[CheckpointCharacterBases["CHROME"] = 3] = "CHROME";
    CheckpointCharacterBases[CheckpointCharacterBases["GALACTIC"] = 4] = "GALACTIC";
    CheckpointCharacterBases[CheckpointCharacterBases["FOREST"] = 5] = "FOREST";
    CheckpointCharacterBases[CheckpointCharacterBases["MIDNIGHT"] = 6] = "MIDNIGHT";
    CheckpointCharacterBases[CheckpointCharacterBases["GLACIER"] = 7] = "GLACIER";
    CheckpointCharacterBases[CheckpointCharacterBases["ORANGE"] = 8] = "ORANGE";
    CheckpointCharacterBases[CheckpointCharacterBases["PURPLE"] = 9] = "PURPLE";
    CheckpointCharacterBases[CheckpointCharacterBases["RED"] = 10] = "RED";
    CheckpointCharacterBases[CheckpointCharacterBases["COBALT"] = 11] = "COBALT";
    CheckpointCharacterBases[CheckpointCharacterBases["X_RAY"] = 12] = "X_RAY";
    CheckpointCharacterBases[CheckpointCharacterBases["LIQUID"] = 13] = "LIQUID";
    CheckpointCharacterBases[CheckpointCharacterBases["BUTTER"] = 14] = "BUTTER";
    CheckpointCharacterBases[CheckpointCharacterBases["IRIDESCENT"] = 15] = "IRIDESCENT";
})(CheckpointCharacterBases || (exports.CheckpointCharacterBases = CheckpointCharacterBases = {}));
var CheckpointCharacterFaces;
(function (CheckpointCharacterFaces) {
    CheckpointCharacterFaces[CheckpointCharacterFaces["CHILL"] = 1] = "CHILL";
    CheckpointCharacterFaces[CheckpointCharacterFaces["CRY_BABY"] = 2] = "CRY_BABY";
    CheckpointCharacterFaces[CheckpointCharacterFaces["BORED"] = 3] = "BORED";
    CheckpointCharacterFaces[CheckpointCharacterFaces["LOCKED_IN"] = 4] = "LOCKED_IN";
    CheckpointCharacterFaces[CheckpointCharacterFaces["SMITTEN"] = 5] = "SMITTEN";
    CheckpointCharacterFaces[CheckpointCharacterFaces["CONFUSED"] = 6] = "CONFUSED";
    CheckpointCharacterFaces[CheckpointCharacterFaces["ANXIOUS"] = 7] = "ANXIOUS";
    CheckpointCharacterFaces[CheckpointCharacterFaces["SPARKLY"] = 8] = "SPARKLY";
    CheckpointCharacterFaces[CheckpointCharacterFaces["RAGE"] = 9] = "RAGE";
    CheckpointCharacterFaces[CheckpointCharacterFaces["SUS"] = 10] = "SUS";
    CheckpointCharacterFaces[CheckpointCharacterFaces["SPELLBOUND"] = 11] = "SPELLBOUND";
    CheckpointCharacterFaces[CheckpointCharacterFaces["CURSED"] = 12] = "CURSED";
    CheckpointCharacterFaces[CheckpointCharacterFaces["FREE_FALL"] = 13] = "FREE_FALL";
    CheckpointCharacterFaces[CheckpointCharacterFaces["POSSESSED"] = 14] = "POSSESSED";
    CheckpointCharacterFaces[CheckpointCharacterFaces["AWKWARD"] = 15] = "AWKWARD";
})(CheckpointCharacterFaces || (exports.CheckpointCharacterFaces = CheckpointCharacterFaces = {}));
var CheckpointCharacterHats;
(function (CheckpointCharacterHats) {
    CheckpointCharacterHats[CheckpointCharacterHats["NONE"] = 0] = "NONE";
    CheckpointCharacterHats[CheckpointCharacterHats["CAP"] = 1] = "CAP";
    CheckpointCharacterHats[CheckpointCharacterHats["ELVEN_HEADPIECE"] = 2] = "ELVEN_HEADPIECE";
    CheckpointCharacterHats[CheckpointCharacterHats["HEADPHONES"] = 3] = "HEADPHONES";
    CheckpointCharacterHats[CheckpointCharacterHats["TEDDY_BEANIE"] = 4] = "TEDDY_BEANIE";
    CheckpointCharacterHats[CheckpointCharacterHats["PIERCINGS"] = 5] = "PIERCINGS";
    CheckpointCharacterHats[CheckpointCharacterHats["HEADBAND"] = 6] = "HEADBAND";
    CheckpointCharacterHats[CheckpointCharacterHats["SUNGLASSES"] = 7] = "SUNGLASSES";
    CheckpointCharacterHats[CheckpointCharacterHats["BANANA_PEEL"] = 8] = "BANANA_PEEL";
    CheckpointCharacterHats[CheckpointCharacterHats["LEAF"] = 9] = "LEAF";
    CheckpointCharacterHats[CheckpointCharacterHats["FIRE"] = 10] = "FIRE";
    CheckpointCharacterHats[CheckpointCharacterHats["HALO"] = 11] = "HALO";
    CheckpointCharacterHats[CheckpointCharacterHats["BRAIN"] = 12] = "BRAIN";
    CheckpointCharacterHats[CheckpointCharacterHats["TRAFFIC_CONE"] = 13] = "TRAFFIC_CONE";
    CheckpointCharacterHats[CheckpointCharacterHats["CROWN"] = 14] = "CROWN";
})(CheckpointCharacterHats || (exports.CheckpointCharacterHats = CheckpointCharacterHats = {}));
var CheckpointCharacterOutfits;
(function (CheckpointCharacterOutfits) {
    CheckpointCharacterOutfits[CheckpointCharacterOutfits["NONE"] = 0] = "NONE";
    CheckpointCharacterOutfits[CheckpointCharacterOutfits["BADDIE_DEFAULT"] = 1] = "BADDIE_DEFAULT";
    CheckpointCharacterOutfits[CheckpointCharacterOutfits["TRAVELER_DEFAULT"] = 2] = "TRAVELER_DEFAULT";
    CheckpointCharacterOutfits[CheckpointCharacterOutfits["STREAMER_DEFAULT"] = 3] = "STREAMER_DEFAULT";
    CheckpointCharacterOutfits[CheckpointCharacterOutfits["CAMPER_DEFAULT"] = 4] = "CAMPER_DEFAULT";
    CheckpointCharacterOutfits[CheckpointCharacterOutfits["ATHLETE_DEFAULT"] = 5] = "ATHLETE_DEFAULT";
    CheckpointCharacterOutfits[CheckpointCharacterOutfits["COWPOKE_DEFAULT"] = 6] = "COWPOKE_DEFAULT";
    CheckpointCharacterOutfits[CheckpointCharacterOutfits["GOTH_DEFAULT"] = 7] = "GOTH_DEFAULT";
    CheckpointCharacterOutfits[CheckpointCharacterOutfits["ASTRONAUT_DEFAULT"] = 8] = "ASTRONAUT_DEFAULT";
    CheckpointCharacterOutfits[CheckpointCharacterOutfits["JESTER_DEFAULT"] = 9] = "JESTER_DEFAULT";
    CheckpointCharacterOutfits[CheckpointCharacterOutfits["TRASH_CAN_DEFAULT"] = 10] = "TRASH_CAN_DEFAULT";
    CheckpointCharacterOutfits[CheckpointCharacterOutfits["MAGE_DEFAULT"] = 11] = "MAGE_DEFAULT";
    CheckpointCharacterOutfits[CheckpointCharacterOutfits["MECH_DEFAULT"] = 12] = "MECH_DEFAULT";
    CheckpointCharacterOutfits[CheckpointCharacterOutfits["KNIGHT_DEFAULT"] = 13] = "KNIGHT_DEFAULT";
    CheckpointCharacterOutfits[CheckpointCharacterOutfits["MAGICAL_DEFAULT"] = 14] = "MAGICAL_DEFAULT";
    CheckpointCharacterOutfits[CheckpointCharacterOutfits["BADDIE_MONOCHROME"] = 15] = "BADDIE_MONOCHROME";
    CheckpointCharacterOutfits[CheckpointCharacterOutfits["BADDIE_VIOLET"] = 16] = "BADDIE_VIOLET";
    CheckpointCharacterOutfits[CheckpointCharacterOutfits["BADDIE_PASTEL"] = 17] = "BADDIE_PASTEL";
    CheckpointCharacterOutfits[CheckpointCharacterOutfits["BADDIE_SUNSET"] = 18] = "BADDIE_SUNSET";
    CheckpointCharacterOutfits[CheckpointCharacterOutfits["TRAVELER_HAZE"] = 19] = "TRAVELER_HAZE";
    CheckpointCharacterOutfits[CheckpointCharacterOutfits["TRAVELER_MOSS"] = 20] = "TRAVELER_MOSS";
    CheckpointCharacterOutfits[CheckpointCharacterOutfits["TRAVELER_CHRONO"] = 21] = "TRAVELER_CHRONO";
    CheckpointCharacterOutfits[CheckpointCharacterOutfits["TRAVELER_UMBER"] = 22] = "TRAVELER_UMBER";
    CheckpointCharacterOutfits[CheckpointCharacterOutfits["STREAMER_FLAMES"] = 23] = "STREAMER_FLAMES";
    CheckpointCharacterOutfits[CheckpointCharacterOutfits["STREAMER_STRIPES"] = 24] = "STREAMER_STRIPES";
    CheckpointCharacterOutfits[CheckpointCharacterOutfits["STREAMER_SMILEY"] = 25] = "STREAMER_SMILEY";
    CheckpointCharacterOutfits[CheckpointCharacterOutfits["STREAMER_VINTAGE"] = 26] = "STREAMER_VINTAGE";
    CheckpointCharacterOutfits[CheckpointCharacterOutfits["CAMPER_PLAID"] = 27] = "CAMPER_PLAID";
    CheckpointCharacterOutfits[CheckpointCharacterOutfits["CAMPER_SWAMP"] = 28] = "CAMPER_SWAMP";
    CheckpointCharacterOutfits[CheckpointCharacterOutfits["CAMPER_GLAMP"] = 29] = "CAMPER_GLAMP";
    CheckpointCharacterOutfits[CheckpointCharacterOutfits["CAMPER_AMBER"] = 30] = "CAMPER_AMBER";
    CheckpointCharacterOutfits[CheckpointCharacterOutfits["ATHLETE_BLOCKED"] = 31] = "ATHLETE_BLOCKED";
    CheckpointCharacterOutfits[CheckpointCharacterOutfits["ATHLETE_FADED"] = 32] = "ATHLETE_FADED";
    CheckpointCharacterOutfits[CheckpointCharacterOutfits["ATHLETE_CHECKERED"] = 33] = "ATHLETE_CHECKERED";
    CheckpointCharacterOutfits[CheckpointCharacterOutfits["ATHLETE_LINED"] = 34] = "ATHLETE_LINED";
    CheckpointCharacterOutfits[CheckpointCharacterOutfits["COWPOKE_ONYX"] = 35] = "COWPOKE_ONYX";
    CheckpointCharacterOutfits[CheckpointCharacterOutfits["COWPOKE_STEEL"] = 36] = "COWPOKE_STEEL";
    CheckpointCharacterOutfits[CheckpointCharacterOutfits["COWPOKE_DENIM"] = 37] = "COWPOKE_DENIM";
    CheckpointCharacterOutfits[CheckpointCharacterOutfits["COWPOKE_BLUSH"] = 38] = "COWPOKE_BLUSH";
    CheckpointCharacterOutfits[CheckpointCharacterOutfits["GOTH_SIREN"] = 39] = "GOTH_SIREN";
    CheckpointCharacterOutfits[CheckpointCharacterOutfits["GOTH_SERPENT"] = 40] = "GOTH_SERPENT";
    CheckpointCharacterOutfits[CheckpointCharacterOutfits["GOTH_RAVEN"] = 41] = "GOTH_RAVEN";
    CheckpointCharacterOutfits[CheckpointCharacterOutfits["GOTH_VAMP"] = 42] = "GOTH_VAMP";
    CheckpointCharacterOutfits[CheckpointCharacterOutfits["ASTRONAUT_STARDUST"] = 43] = "ASTRONAUT_STARDUST";
    CheckpointCharacterOutfits[CheckpointCharacterOutfits["ASTRONAUT_MARTIAN"] = 44] = "ASTRONAUT_MARTIAN";
    CheckpointCharacterOutfits[CheckpointCharacterOutfits["ASTRONAUT_SOLAR"] = 45] = "ASTRONAUT_SOLAR";
    CheckpointCharacterOutfits[CheckpointCharacterOutfits["ASTRONAUT_COSMIC"] = 46] = "ASTRONAUT_COSMIC";
    CheckpointCharacterOutfits[CheckpointCharacterOutfits["JESTER_CONFETTI"] = 47] = "JESTER_CONFETTI";
    CheckpointCharacterOutfits[CheckpointCharacterOutfits["JESTER_CARNIVAL"] = 48] = "JESTER_CARNIVAL";
    CheckpointCharacterOutfits[CheckpointCharacterOutfits["JESTER_SUNRISE"] = 49] = "JESTER_SUNRISE";
    CheckpointCharacterOutfits[CheckpointCharacterOutfits["JESTER_NIGHTFALL"] = 50] = "JESTER_NIGHTFALL";
    CheckpointCharacterOutfits[CheckpointCharacterOutfits["TRASH_CAN_BLACKOUT"] = 51] = "TRASH_CAN_BLACKOUT";
    CheckpointCharacterOutfits[CheckpointCharacterOutfits["TRASH_CAN_CAUTION"] = 52] = "TRASH_CAN_CAUTION";
    CheckpointCharacterOutfits[CheckpointCharacterOutfits["TRASH_CAN_BUBBLEGUM"] = 53] = "TRASH_CAN_BUBBLEGUM";
    CheckpointCharacterOutfits[CheckpointCharacterOutfits["TRASH_CAN_TOXIC"] = 54] = "TRASH_CAN_TOXIC";
    CheckpointCharacterOutfits[CheckpointCharacterOutfits["MAGE_SHADOW"] = 55] = "MAGE_SHADOW";
    CheckpointCharacterOutfits[CheckpointCharacterOutfits["MAGE_DUSK"] = 56] = "MAGE_DUSK";
    CheckpointCharacterOutfits[CheckpointCharacterOutfits["MAGE_WILDWOOD"] = 57] = "MAGE_WILDWOOD";
    CheckpointCharacterOutfits[CheckpointCharacterOutfits["MAGE_WINTER"] = 58] = "MAGE_WINTER";
    CheckpointCharacterOutfits[CheckpointCharacterOutfits["MECH_AERO"] = 59] = "MECH_AERO";
    CheckpointCharacterOutfits[CheckpointCharacterOutfits["MECH_VIPER"] = 60] = "MECH_VIPER";
    CheckpointCharacterOutfits[CheckpointCharacterOutfits["MECH_ULTRAVIOLET"] = 61] = "MECH_ULTRAVIOLET";
    CheckpointCharacterOutfits[CheckpointCharacterOutfits["MECH_SANDSTORM"] = 62] = "MECH_SANDSTORM";
    CheckpointCharacterOutfits[CheckpointCharacterOutfits["KNIGHT_IRON"] = 63] = "KNIGHT_IRON";
    CheckpointCharacterOutfits[CheckpointCharacterOutfits["KNIGHT_RUST"] = 64] = "KNIGHT_RUST";
    CheckpointCharacterOutfits[CheckpointCharacterOutfits["KNIGHT_PETAL"] = 65] = "KNIGHT_PETAL";
    CheckpointCharacterOutfits[CheckpointCharacterOutfits["KNIGHT_GLACIER"] = 66] = "KNIGHT_GLACIER";
    CheckpointCharacterOutfits[CheckpointCharacterOutfits["MAGICAL_SAPPHIRE"] = 67] = "MAGICAL_SAPPHIRE";
    CheckpointCharacterOutfits[CheckpointCharacterOutfits["MAGICAL_AMETHYST"] = 68] = "MAGICAL_AMETHYST";
    CheckpointCharacterOutfits[CheckpointCharacterOutfits["MAGICAL_FROST"] = 69] = "MAGICAL_FROST";
    CheckpointCharacterOutfits[CheckpointCharacterOutfits["MAGICAL_CITRINE"] = 70] = "MAGICAL_CITRINE";
})(CheckpointCharacterOutfits || (exports.CheckpointCharacterOutfits = CheckpointCharacterOutfits = {}));
var CheckpointCharacterShoes;
(function (CheckpointCharacterShoes) {
    CheckpointCharacterShoes[CheckpointCharacterShoes["NONE"] = 0] = "NONE";
    CheckpointCharacterShoes[CheckpointCharacterShoes["SNEAKERS"] = 1] = "SNEAKERS";
    CheckpointCharacterShoes[CheckpointCharacterShoes["SOCKS"] = 2] = "SOCKS";
    CheckpointCharacterShoes[CheckpointCharacterShoes["WUMPUS_SLIPPERS"] = 3] = "WUMPUS_SLIPPERS";
    CheckpointCharacterShoes[CheckpointCharacterShoes["BIONIC"] = 4] = "BIONIC";
    CheckpointCharacterShoes[CheckpointCharacterShoes["PLATFORMS"] = 5] = "PLATFORMS";
    CheckpointCharacterShoes[CheckpointCharacterShoes["WESTERN_BOOTS"] = 6] = "WESTERN_BOOTS";
    CheckpointCharacterShoes[CheckpointCharacterShoes["KITTY_PAWS"] = 7] = "KITTY_PAWS";
    CheckpointCharacterShoes[CheckpointCharacterShoes["ROLLER_SKATES"] = 8] = "ROLLER_SKATES";
    CheckpointCharacterShoes[CheckpointCharacterShoes["SNOW_SHOES"] = 9] = "SNOW_SHOES";
    CheckpointCharacterShoes[CheckpointCharacterShoes["ICARUS_SANDALS"] = 10] = "ICARUS_SANDALS";
    CheckpointCharacterShoes[CheckpointCharacterShoes["CLOWN"] = 11] = "CLOWN";
    CheckpointCharacterShoes[CheckpointCharacterShoes["FANCY_HEELS"] = 12] = "FANCY_HEELS";
    CheckpointCharacterShoes[CheckpointCharacterShoes["BALLET"] = 13] = "BALLET";
    CheckpointCharacterShoes[CheckpointCharacterShoes["CYBER_STOMPERS"] = 14] = "CYBER_STOMPERS";
})(CheckpointCharacterShoes || (exports.CheckpointCharacterShoes = CheckpointCharacterShoes = {}));
var CheckpointCharacterWearables;
(function (CheckpointCharacterWearables) {
    CheckpointCharacterWearables[CheckpointCharacterWearables["NONE"] = 0] = "NONE";
    CheckpointCharacterWearables[CheckpointCharacterWearables["ANGEL_WINGS"] = 1] = "ANGEL_WINGS";
    CheckpointCharacterWearables[CheckpointCharacterWearables["STICKERS"] = 2] = "STICKERS";
    CheckpointCharacterWearables[CheckpointCharacterWearables["TOTE"] = 3] = "TOTE";
    CheckpointCharacterWearables[CheckpointCharacterWearables["WIZARD_STAFF"] = 4] = "WIZARD_STAFF";
    CheckpointCharacterWearables[CheckpointCharacterWearables["SKATEBOARD"] = 5] = "SKATEBOARD";
    CheckpointCharacterWearables[CheckpointCharacterWearables["DRAGON_WINGS"] = 6] = "DRAGON_WINGS";
    CheckpointCharacterWearables[CheckpointCharacterWearables["TAKE_OUT_BAG"] = 7] = "TAKE_OUT_BAG";
    CheckpointCharacterWearables[CheckpointCharacterWearables["PIXEL_WRENCH"] = 8] = "PIXEL_WRENCH";
    CheckpointCharacterWearables[CheckpointCharacterWearables["MECH_WINGS"] = 9] = "MECH_WINGS";
    CheckpointCharacterWearables[CheckpointCharacterWearables["SWORD"] = 10] = "SWORD";
    CheckpointCharacterWearables[CheckpointCharacterWearables["DEVIANT_TAIL"] = 11] = "DEVIANT_TAIL";
    CheckpointCharacterWearables[CheckpointCharacterWearables["MAGICAL_STAFF"] = 12] = "MAGICAL_STAFF";
    CheckpointCharacterWearables[CheckpointCharacterWearables["BUTTERFLY_WINGS"] = 13] = "BUTTERFLY_WINGS";
    CheckpointCharacterWearables[CheckpointCharacterWearables["CAT_BACKPACK"] = 14] = "CAT_BACKPACK";
})(CheckpointCharacterWearables || (exports.CheckpointCharacterWearables = CheckpointCharacterWearables = {}));
var DisplayNameFont;
(function (DisplayNameFont) {
    /** Bangers */
    DisplayNameFont[DisplayNameFont["BANGERS"] = 1] = "BANGERS";
    /** BioRhyme */
    DisplayNameFont[DisplayNameFont["BIO_RHYME"] = 2] = "BIO_RHYME";
    /** Cherry Bomb One */
    DisplayNameFont[DisplayNameFont["CHERRY_BOMB"] = 3] = "CHERRY_BOMB";
    /** Chicle */
    DisplayNameFont[DisplayNameFont["CHICLE"] = 4] = "CHICLE";
    /** Compagnon */
    DisplayNameFont[DisplayNameFont["COMPAGNON"] = 5] = "COMPAGNON";
    /** MuseoModerno */
    DisplayNameFont[DisplayNameFont["MUSEO_MODERNO"] = 6] = "MUSEO_MODERNO";
    /** Néo-Castel */
    DisplayNameFont[DisplayNameFont["NEO_CASTEL"] = 7] = "NEO_CASTEL";
    DisplayNameFont[DisplayNameFont["PIXELFY"] = 8] = "PIXELFY";
    /** Ribes */
    DisplayNameFont[DisplayNameFont["RIBES"] = 9] = "RIBES";
    /** Sinistre */
    DisplayNameFont[DisplayNameFont["SINISTRE"] = 10] = "SINISTRE";
    /** Default font */
    DisplayNameFont[DisplayNameFont["DEFAULT"] = 11] = "DEFAULT";
    /** Zilla Slab */
    DisplayNameFont[DisplayNameFont["ZILLA_SLAB"] = 12] = "ZILLA_SLAB";
})(DisplayNameFont || (exports.DisplayNameFont = DisplayNameFont = {}));
var DisplayNameEffect;
(function (DisplayNameEffect) {
    /** Displays the first color provided */
    DisplayNameEffect[DisplayNameEffect["SOLID"] = 1] = "SOLID";
    /** Two color gradient */
    DisplayNameEffect[DisplayNameEffect["GRADIENT"] = 2] = "GRADIENT";
    /** Glow around the name */
    DisplayNameEffect[DisplayNameEffect["NEON"] = 3] = "NEON";
    /** Subtle vertical gradient and stroke */
    DisplayNameEffect[DisplayNameEffect["TOON"] = 4] = "TOON";
    /** Colored dropshadow */
    DisplayNameEffect[DisplayNameEffect["POP"] = 5] = "POP";
    /** Alternate gradient style */
    DisplayNameEffect[DisplayNameEffect["GLOW"] = 6] = "GLOW";
})(DisplayNameEffect || (exports.DisplayNameEffect = DisplayNameEffect = {}));
var InviteTargetUsersJobStatus;
(function (InviteTargetUsersJobStatus) {
    /** Job status is unspecified */
    InviteTargetUsersJobStatus[InviteTargetUsersJobStatus["UNSPECIFIED"] = 0] = "UNSPECIFIED";
    /** Job is currently being processed */
    InviteTargetUsersJobStatus[InviteTargetUsersJobStatus["PROCESSING"] = 1] = "PROCESSING";
    /** Job has been completed */
    InviteTargetUsersJobStatus[InviteTargetUsersJobStatus["COMPLETED"] = 2] = "COMPLETED";
    /** Job has failed (see `error_message`) */
    InviteTargetUsersJobStatus[InviteTargetUsersJobStatus["FAILED"] = 3] = "FAILED";
})(InviteTargetUsersJobStatus || (exports.InviteTargetUsersJobStatus = InviteTargetUsersJobStatus = {}));
var ApplicationInternalGuildRestriction;
(function (ApplicationInternalGuildRestriction) {
    ApplicationInternalGuildRestriction[ApplicationInternalGuildRestriction["JOIN_ALL"] = 1] = "JOIN_ALL";
    ApplicationInternalGuildRestriction[ApplicationInternalGuildRestriction["JOIN_EXTERNAL_ONLY"] = 2] = "JOIN_EXTERNAL_ONLY";
    ApplicationInternalGuildRestriction[ApplicationInternalGuildRestriction["JOIN_INTERNAL_ONLY"] = 3] = "JOIN_INTERNAL_ONLY";
})(ApplicationInternalGuildRestriction || (exports.ApplicationInternalGuildRestriction = ApplicationInternalGuildRestriction = {}));
var EmbeddedActivityOrientationLockStateType;
(function (EmbeddedActivityOrientationLockStateType) {
    /** Unrestricted orientation */
    EmbeddedActivityOrientationLockStateType[EmbeddedActivityOrientationLockStateType["UNLOCKED"] = 1] = "UNLOCKED";
    /** Portrait only */
    EmbeddedActivityOrientationLockStateType[EmbeddedActivityOrientationLockStateType["PORTRAIT"] = 2] = "PORTRAIT";
    /** Landscape only */
    EmbeddedActivityOrientationLockStateType[EmbeddedActivityOrientationLockStateType["LANDSCAPE"] = 3] = "LANDSCAPE";
})(EmbeddedActivityOrientationLockStateType || (exports.EmbeddedActivityOrientationLockStateType = EmbeddedActivityOrientationLockStateType = {}));
var EmbeddedActivityLabelType;
(function (EmbeddedActivityLabelType) {
    /** No special label */
    EmbeddedActivityLabelType[EmbeddedActivityLabelType["NONE"] = 0] = "NONE";
    /** The activity is new */
    EmbeddedActivityLabelType[EmbeddedActivityLabelType["NEW"] = 1] = "NEW";
    /** The activity has been recently updated */
    EmbeddedActivityLabelType[EmbeddedActivityLabelType["UPDATED"] = 2] = "UPDATED";
})(EmbeddedActivityLabelType || (exports.EmbeddedActivityLabelType = EmbeddedActivityLabelType = {}));
exports.EmbeddedActivityReleasePhases = ["in_development", "activities_team", "employee_release", "soft_launch", "soft_launch_multi_geo", "global_launch"];
exports.EmbeddedActivitySurfaces = ["voice_launcher", "text_launcher"];
exports.EmbeddedActivityPlatformTypes = ["web", "android", "ios"];
exports.PricingLocalizationStrategies = ["localized_price_sets"];
exports.OperatingSystemTypes = ["windows", "osx", "linux", "android", "ios", "playstation", "xbox", "unknown"];
exports.TeamMemberRoleTypes = ["admin", "developer", "read_only"];
var ApprovableConsoleType;
(function (ApprovableConsoleType) {
    /** Xbox */
    ApprovableConsoleType[ApprovableConsoleType["XBOX"] = 1] = "XBOX";
    /** PlayStation */
    ApprovableConsoleType[ApprovableConsoleType["PLAYSTATION_5"] = 2] = "PLAYSTATION_5";
    /** PlayStation */
    ApprovableConsoleType[ApprovableConsoleType["PLAYSTATION_4"] = 3] = "PLAYSTATION_4";
})(ApprovableConsoleType || (exports.ApprovableConsoleType = ApprovableConsoleType = {}));
var OverlayMethodFlags;
(function (OverlayMethodFlags) {
    /** Overlay can be rendered out of process */
    OverlayMethodFlags[OverlayMethodFlags["OUT_OF_PROCESS"] = 1] = "OUT_OF_PROCESS";
})(OverlayMethodFlags || (exports.OverlayMethodFlags = OverlayMethodFlags = {}));
var TeamPayoutAccountStatus;
(function (TeamPayoutAccountStatus) {
    /** Team has not submitted a payout account application */
    TeamPayoutAccountStatus[TeamPayoutAccountStatus["UNSUBMITTED"] = 1] = "UNSUBMITTED";
    /** Team's payout account application is pending approval */
    TeamPayoutAccountStatus[TeamPayoutAccountStatus["PENDING"] = 2] = "PENDING";
    /** Team's payout account requires action to receive payouts */
    TeamPayoutAccountStatus[TeamPayoutAccountStatus["ACTION_REQUIRED"] = 3] = "ACTION_REQUIRED";
    /** Team's payout account is active and can receive payouts */
    TeamPayoutAccountStatus[TeamPayoutAccountStatus["ACTIVE"] = 4] = "ACTIVE";
    /** Team's payout account is blocked and cannot receive payouts */
    TeamPayoutAccountStatus[TeamPayoutAccountStatus["BLOCKED"] = 5] = "BLOCKED";
    /** Team's payout account is suspended and cannot receive payouts */
    TeamPayoutAccountStatus[TeamPayoutAccountStatus["SUSPENDED"] = 6] = "SUSPENDED";
})(TeamPayoutAccountStatus || (exports.TeamPayoutAccountStatus = TeamPayoutAccountStatus = {}));
var TeamPayoutGateway;
(function (TeamPayoutGateway) {
    /** Stripe Top-Up */
    TeamPayoutGateway[TeamPayoutGateway["STRIPE_TOPUP"] = 1] = "STRIPE_TOPUP";
    /** Tipalti */
    TeamPayoutGateway[TeamPayoutGateway["TIPALTI"] = 2] = "TIPALTI";
    /** Stripe */
    TeamPayoutGateway[TeamPayoutGateway["STRIPE_PRIMARY"] = 3] = "STRIPE_PRIMARY";
})(TeamPayoutGateway || (exports.TeamPayoutGateway = TeamPayoutGateway = {}));
var ApplicationType;
(function (ApplicationType) {
    /** A game integrating with Discord through the legacy GameSDK or sold on the defunct game store */
    ApplicationType[ApplicationType["DEPRECATED_GAME"] = 1] = "DEPRECATED_GAME";
    /** @deprecated A music service integrating with Discord */
    ApplicationType[ApplicationType["MUSIC"] = 2] = "MUSIC";
    /** A limited application used for ticketed event SKUs */
    ApplicationType[ApplicationType["TICKETED_EVENTS"] = 3] = "TICKETED_EVENTS";
    /** A limited application used for creator monetization (e.g. role subscription) SKUs */
    ApplicationType[ApplicationType["CREATOR_MONETIZATION"] = 4] = "CREATOR_MONETIZATION";
    /** A game integrating with Discord */
    ApplicationType[ApplicationType["GAME"] = 5] = "GAME";
})(ApplicationType || (exports.ApplicationType = ApplicationType = {}));
var LobbyMemberFlags;
(function (LobbyMemberFlags) {
    LobbyMemberFlags[LobbyMemberFlags["CAN_LINK_LOBBY"] = 1] = "CAN_LINK_LOBBY";
})(LobbyMemberFlags || (exports.LobbyMemberFlags = LobbyMemberFlags = {}));
var MessageReferenceType;
(function (MessageReferenceType) {
    /** A standard reference used by replies and system messages */
    MessageReferenceType[MessageReferenceType["DEFAULT"] = 0] = "DEFAULT";
    /** A reference used to point to a message at a point in time */
    MessageReferenceType[MessageReferenceType["FORWARD"] = 1] = "FORWARD";
})(MessageReferenceType || (exports.MessageReferenceType = MessageReferenceType = {}));
var StatusDisplayType;
(function (StatusDisplayType) {
    /** Display the `name` field */
    StatusDisplayType[StatusDisplayType["NAME"] = 0] = "NAME";
    /** Display the `state` field */
    StatusDisplayType[StatusDisplayType["STATE"] = 1] = "STATE";
    /** Display the `details` field */
    StatusDisplayType[StatusDisplayType["DETAILS"] = 2] = "DETAILS";
})(StatusDisplayType || (exports.StatusDisplayType = StatusDisplayType = {}));
// entries are intentionally not aligned
/** The error codes that can be received. See [Discord's Documentation](https://discord.com/developers/docs/topics/opcodes-and-status-codes#json). */
var JSONErrorCodes;
(function (JSONErrorCodes) {
    JSONErrorCodes[JSONErrorCodes["GENERAL_ERROR"] = 0] = "GENERAL_ERROR";
    JSONErrorCodes[JSONErrorCodes["UNKNOWN_ACCOUNT"] = 10001] = "UNKNOWN_ACCOUNT";
    JSONErrorCodes[JSONErrorCodes["UNKNOWN_APPLICATION"] = 10002] = "UNKNOWN_APPLICATION";
    JSONErrorCodes[JSONErrorCodes["UNKNOWN_CHANNEL"] = 10003] = "UNKNOWN_CHANNEL";
    JSONErrorCodes[JSONErrorCodes["UNKNOWN_GUILD"] = 10004] = "UNKNOWN_GUILD";
    JSONErrorCodes[JSONErrorCodes["UNKNOWN_INTEGRATION"] = 10005] = "UNKNOWN_INTEGRATION";
    JSONErrorCodes[JSONErrorCodes["UNKNOWN_INVITE"] = 10006] = "UNKNOWN_INVITE";
    JSONErrorCodes[JSONErrorCodes["UNKNOWN_MEMBER"] = 10007] = "UNKNOWN_MEMBER";
    JSONErrorCodes[JSONErrorCodes["UNKNOWN_MESSAGE"] = 10008] = "UNKNOWN_MESSAGE";
    JSONErrorCodes[JSONErrorCodes["UNKNOWN_OVERWRITE"] = 10009] = "UNKNOWN_OVERWRITE";
    JSONErrorCodes[JSONErrorCodes["UNKNOWN_PROVIDER"] = 10010] = "UNKNOWN_PROVIDER";
    JSONErrorCodes[JSONErrorCodes["UNKNOWN_PLATFORM"] = 10010] = "UNKNOWN_PLATFORM";
    JSONErrorCodes[JSONErrorCodes["UNKNOWN_ROLE"] = 10011] = "UNKNOWN_ROLE";
    JSONErrorCodes[JSONErrorCodes["UNKNOWN_TOKEN"] = 10012] = "UNKNOWN_TOKEN";
    JSONErrorCodes[JSONErrorCodes["UNKNOWN_USER"] = 10013] = "UNKNOWN_USER";
    JSONErrorCodes[JSONErrorCodes["UNKNOWN_EMOJI"] = 10014] = "UNKNOWN_EMOJI";
    JSONErrorCodes[JSONErrorCodes["UNKNOWN_WEBHOOK"] = 10015] = "UNKNOWN_WEBHOOK";
    JSONErrorCodes[JSONErrorCodes["UNKNOWN_WEBHOOK_SERVICE"] = 10016] = "UNKNOWN_WEBHOOK_SERVICE";
    JSONErrorCodes[JSONErrorCodes["UNKNOWN_SESSION"] = 10020] = "UNKNOWN_SESSION";
    JSONErrorCodes[JSONErrorCodes["UNKNOWN_ASSET"] = 10021] = "UNKNOWN_ASSET";
    JSONErrorCodes[JSONErrorCodes["UNKNOWN_BAN"] = 10026] = "UNKNOWN_BAN";
    JSONErrorCodes[JSONErrorCodes["UNKNOWN_SKU"] = 10027] = "UNKNOWN_SKU";
    JSONErrorCodes[JSONErrorCodes["UNKNOWN_STORE_LISTING"] = 10028] = "UNKNOWN_STORE_LISTING";
    JSONErrorCodes[JSONErrorCodes["UNKNOWN_ENTITLEMENT"] = 10029] = "UNKNOWN_ENTITLEMENT";
    JSONErrorCodes[JSONErrorCodes["UNKNOWN_BUILD"] = 10030] = "UNKNOWN_BUILD";
    JSONErrorCodes[JSONErrorCodes["UNKNOWN_LOBBY"] = 10031] = "UNKNOWN_LOBBY";
    JSONErrorCodes[JSONErrorCodes["UNKNOWN_BRANCH"] = 10032] = "UNKNOWN_BRANCH";
    JSONErrorCodes[JSONErrorCodes["UNKNOWN_STORE_DIRECTORY_LAYOUT"] = 10033] = "UNKNOWN_STORE_DIRECTORY_LAYOUT";
    JSONErrorCodes[JSONErrorCodes["UNKNOWN_REDISTRIBUTABLE"] = 10036] = "UNKNOWN_REDISTRIBUTABLE";
    JSONErrorCodes[JSONErrorCodes["UNKNOWN_GIFT_CODE"] = 10038] = "UNKNOWN_GIFT_CODE";
    JSONErrorCodes[JSONErrorCodes["UNKNOWN_STREAM"] = 10049] = "UNKNOWN_STREAM";
    JSONErrorCodes[JSONErrorCodes["UNKNOWN_PREMIUM_SERVER_SUBSCRIBE_COOLDOWN"] = 10050] = "UNKNOWN_PREMIUM_SERVER_SUBSCRIBE_COOLDOWN";
    JSONErrorCodes[JSONErrorCodes["UNKNOWN_GUILD_TEMPLATE"] = 10057] = "UNKNOWN_GUILD_TEMPLATE";
    JSONErrorCodes[JSONErrorCodes["UNKNOWN_DISCOVERABLE_SERVER_CATEGORY"] = 10059] = "UNKNOWN_DISCOVERABLE_SERVER_CATEGORY";
    JSONErrorCodes[JSONErrorCodes["UNKNOWN_STICKER"] = 10060] = "UNKNOWN_STICKER";
    JSONErrorCodes[JSONErrorCodes["UNKNOWN_STICKER_PACK"] = 10061] = "UNKNOWN_STICKER_PACK";
    JSONErrorCodes[JSONErrorCodes["UNKNOWN_INTERACTION"] = 10062] = "UNKNOWN_INTERACTION";
    JSONErrorCodes[JSONErrorCodes["UNKNOWN_APPLICATION_COMMAND"] = 10063] = "UNKNOWN_APPLICATION_COMMAND";
    JSONErrorCodes[JSONErrorCodes["UNKNOWN_VOICE_STATE"] = 10065] = "UNKNOWN_VOICE_STATE";
    JSONErrorCodes[JSONErrorCodes["UNKNOWN_APPLICATION_COMMAND_PERMISSIONS"] = 10066] = "UNKNOWN_APPLICATION_COMMAND_PERMISSIONS";
    JSONErrorCodes[JSONErrorCodes["UNKNOWN_STAGE_INSTANCE"] = 10067] = "UNKNOWN_STAGE_INSTANCE";
    JSONErrorCodes[JSONErrorCodes["UNKNOWN_GUILD_MEMBER_VERIFICATION_FORM"] = 10068] = "UNKNOWN_GUILD_MEMBER_VERIFICATION_FORM";
    JSONErrorCodes[JSONErrorCodes["UNKNOWN_GUILD_WELCOME_SCREEN"] = 10069] = "UNKNOWN_GUILD_WELCOME_SCREEN";
    JSONErrorCodes[JSONErrorCodes["UNKNOWN_GUILD_SCHEDULED_EVENT"] = 10070] = "UNKNOWN_GUILD_SCHEDULED_EVENT";
    JSONErrorCodes[JSONErrorCodes["UNKNOWN_GUILD_SCHEDULED_EVENT_USER"] = 10071] = "UNKNOWN_GUILD_SCHEDULED_EVENT_USER";
    JSONErrorCodes[JSONErrorCodes["UNKNOWN_TAG"] = 10087] = "UNKNOWN_TAG";
    JSONErrorCodes[JSONErrorCodes["UNKNOWN_SOUND"] = 10097] = "UNKNOWN_SOUND";
    JSONErrorCodes[JSONErrorCodes["UNKNOWN_INVITE_TARGET_USERS_JOB"] = 10124] = "UNKNOWN_INVITE_TARGET_USERS_JOB";
    JSONErrorCodes[JSONErrorCodes["UNKNOWN_INVITE_TARGET_USERS"] = 10129] = "UNKNOWN_INVITE_TARGET_USERS";
    JSONErrorCodes[JSONErrorCodes["BOT_DISALLOWED"] = 20001] = "BOT_DISALLOWED";
    JSONErrorCodes[JSONErrorCodes["BOTS_CANNOT_USE_THIS_ENDPOINT"] = 20001] = "BOTS_CANNOT_USE_THIS_ENDPOINT";
    JSONErrorCodes[JSONErrorCodes["BOT_REQUIRED"] = 20002] = "BOT_REQUIRED";
    JSONErrorCodes[JSONErrorCodes["ONLY_BOTS_CAN_USE_THIS_ENDPOINT"] = 20002] = "ONLY_BOTS_CAN_USE_THIS_ENDPOINT";
    JSONErrorCodes[JSONErrorCodes["RPC_PROXY_DISALLOWED"] = 20003] = "RPC_PROXY_DISALLOWED";
    JSONErrorCodes[JSONErrorCodes["EXPLICIT_CONTENT"] = 20009] = "EXPLICIT_CONTENT";
    JSONErrorCodes[JSONErrorCodes["ACCOUNT_SCHEDULED_FOR_DELETION"] = 20011] = "ACCOUNT_SCHEDULED_FOR_DELETION";
    JSONErrorCodes[JSONErrorCodes["NOT_AUTHORIZED_FOR_APPLICATION"] = 20012] = "NOT_AUTHORIZED_FOR_APPLICATION";
    JSONErrorCodes[JSONErrorCodes["ACCOUNT_DISABLED"] = 20013] = "ACCOUNT_DISABLED";
    JSONErrorCodes[JSONErrorCodes["PREMIUM_SUBSCRIPTION_REQUIRED"] = 20015] = "PREMIUM_SUBSCRIPTION_REQUIRED";
    JSONErrorCodes[JSONErrorCodes["SLOWMODE_RATE_LIMITED"] = 20016] = "SLOWMODE_RATE_LIMITED";
    JSONErrorCodes[JSONErrorCodes["ACCOUNT_OWNER_ONLY"] = 20018] = "ACCOUNT_OWNER_ONLY";
    JSONErrorCodes[JSONErrorCodes["CHANNEL_FOLLOWING_EDIT_RATE_LIMITED"] = 20022] = "CHANNEL_FOLLOWING_EDIT_RATE_LIMITED";
    JSONErrorCodes[JSONErrorCodes["UNDER_MINIMUM_AGE"] = 20024] = "UNDER_MINIMUM_AGE";
    JSONErrorCodes[JSONErrorCodes["QUARANTINED"] = 20026] = "QUARANTINED";
    JSONErrorCodes[JSONErrorCodes["CHANNEL_WRITE_RATE_LIMIT"] = 20028] = "CHANNEL_WRITE_RATE_LIMIT";
    JSONErrorCodes[JSONErrorCodes["GUILD_WRITE_RATE_LIMIT"] = 20029] = "GUILD_WRITE_RATE_LIMIT";
    JSONErrorCodes[JSONErrorCodes["WORDS_NOT_ALLOWED"] = 20031] = "WORDS_NOT_ALLOWED";
    JSONErrorCodes[JSONErrorCodes["GUILD_PREMIUM_SUBSCRIPTION_LEVEL_TOO_LOW"] = 20035] = "GUILD_PREMIUM_SUBSCRIPTION_LEVEL_TOO_LOW";
    JSONErrorCodes[JSONErrorCodes["VANITY_URL_REQUIRED_FOR_PUBLISHED_GUILDS"] = 20040] = "VANITY_URL_REQUIRED_FOR_PUBLISHED_GUILDS";
    JSONErrorCodes[JSONErrorCodes["VANITY_URL_EMPLOYEE_ONLY_GUILD_DISABLED"] = 20044] = "VANITY_URL_EMPLOYEE_ONLY_GUILD_DISABLED";
    JSONErrorCodes[JSONErrorCodes["VANITY_URL_REQUIREMENTS_NOT_MET"] = 20045] = "VANITY_URL_REQUIREMENTS_NOT_MET";
    JSONErrorCodes[JSONErrorCodes["TOO_MANY_GUILDS"] = 30001] = "TOO_MANY_GUILDS";
    JSONErrorCodes[JSONErrorCodes["TOO_MANY_FRIENDS"] = 30002] = "TOO_MANY_FRIENDS";
    JSONErrorCodes[JSONErrorCodes["TOO_MANY_PINS_IN_CHANNEL"] = 30003] = "TOO_MANY_PINS_IN_CHANNEL";
    JSONErrorCodes[JSONErrorCodes["TOO_MANY_RECIPIENTS"] = 30004] = "TOO_MANY_RECIPIENTS";
    JSONErrorCodes[JSONErrorCodes["TOO_MANY_GUILD_ROLES"] = 30005] = "TOO_MANY_GUILD_ROLES";
    JSONErrorCodes[JSONErrorCodes["TOO_MANY_USING_USERNAME"] = 30006] = "TOO_MANY_USING_USERNAME";
    JSONErrorCodes[JSONErrorCodes["TOO_MANY_WEBHOOKS"] = 30007] = "TOO_MANY_WEBHOOKS";
    JSONErrorCodes[JSONErrorCodes["TOO_MANY_EMOJI"] = 30008] = "TOO_MANY_EMOJI";
    JSONErrorCodes[JSONErrorCodes["TOO_MANY_REACTIONS"] = 30010] = "TOO_MANY_REACTIONS";
    JSONErrorCodes[JSONErrorCodes["TOO_MANY_GROUP_CHANNELS"] = 30011] = "TOO_MANY_GROUP_CHANNELS";
    JSONErrorCodes[JSONErrorCodes["TOO_MANY_CHANNELS"] = 30013] = "TOO_MANY_CHANNELS";
    JSONErrorCodes[JSONErrorCodes["TOO_MANY_ATTACHMENTS"] = 30015] = "TOO_MANY_ATTACHMENTS";
    JSONErrorCodes[JSONErrorCodes["TOO_MANY_INVITES"] = 30016] = "TOO_MANY_INVITES";
    JSONErrorCodes[JSONErrorCodes["TOO_MANY_ANIMATED_EMOJI"] = 30018] = "TOO_MANY_ANIMATED_EMOJI";
    JSONErrorCodes[JSONErrorCodes["GUILD_AT_CAPACITY"] = 30019] = "GUILD_AT_CAPACITY";
    JSONErrorCodes[JSONErrorCodes["NOT_ENOUGH_GUILD_MEMBERS"] = 30029] = "NOT_ENOUGH_GUILD_MEMBERS";
    JSONErrorCodes[JSONErrorCodes["TOO_MANY_SERVER_CATEGORIES"] = 30030] = "TOO_MANY_SERVER_CATEGORIES";
    JSONErrorCodes[JSONErrorCodes["GUILD_ALREADY_HAS_TEMPLATE"] = 30031] = "GUILD_ALREADY_HAS_TEMPLATE";
    JSONErrorCodes[JSONErrorCodes["TOO_MANY_APPLICATION_COMMANDS"] = 30032] = "TOO_MANY_APPLICATION_COMMANDS";
    JSONErrorCodes[JSONErrorCodes["TOO_MANY_THREAD_MEMBERS"] = 30033] = "TOO_MANY_THREAD_MEMBERS";
    JSONErrorCodes[JSONErrorCodes["TOO_MANY_APPLICATION_COMMAND_CREATES"] = 30034] = "TOO_MANY_APPLICATION_COMMAND_CREATES";
    JSONErrorCodes[JSONErrorCodes["TOO_MANY_BANS_FOR_NON_GUILD_MEMBERS"] = 30035] = "TOO_MANY_BANS_FOR_NON_GUILD_MEMBERS";
    JSONErrorCodes[JSONErrorCodes["TOO_MANY_BAN_FETCHES"] = 30037] = "TOO_MANY_BAN_FETCHES";
    JSONErrorCodes[JSONErrorCodes["TOO_MANY_UNCOMPLETED_GUILD_SCHEDULED_EVENTS"] = 30038] = "TOO_MANY_UNCOMPLETED_GUILD_SCHEDULED_EVENTS";
    JSONErrorCodes[JSONErrorCodes["TOO_MANY_STICKERS"] = 30039] = "TOO_MANY_STICKERS";
    JSONErrorCodes[JSONErrorCodes["TOO_MANY_PRUNE_REQUESTS"] = 30040] = "TOO_MANY_PRUNE_REQUESTS";
    JSONErrorCodes[JSONErrorCodes["TOO_MANY_GUILD_WIDGET_SETTINGS_UPDATES"] = 30042] = "TOO_MANY_GUILD_WIDGET_SETTINGS_UPDATES";
    JSONErrorCodes[JSONErrorCodes["TOO_MANY_SOUNDBOARD_SOUNDS"] = 30045] = "TOO_MANY_SOUNDBOARD_SOUNDS";
    JSONErrorCodes[JSONErrorCodes["MAXIMUM_NUMBER_OR_EDITS_TO_MESSAGES_OLDER_THAN_1_HOUR"] = 30046] = "MAXIMUM_NUMBER_OR_EDITS_TO_MESSAGES_OLDER_THAN_1_HOUR";
    JSONErrorCodes[JSONErrorCodes["TOO_MANY_PINNED_THREADS"] = 30047] = "TOO_MANY_PINNED_THREADS";
    JSONErrorCodes[JSONErrorCodes["TOO_MANY_FORUM_TAGS"] = 30048] = "TOO_MANY_FORUM_TAGS";
    JSONErrorCodes[JSONErrorCodes["BITRATE_TOO_HIGH"] = 30052] = "BITRATE_TOO_HIGH";
    JSONErrorCodes[JSONErrorCodes["TOO_MANY_PREMIUM_EMOJIS"] = 30056] = "TOO_MANY_PREMIUM_EMOJIS";
    JSONErrorCodes[JSONErrorCodes["TOO_MANY_GUILD_WEBHOOKS"] = 30058] = "TOO_MANY_GUILD_WEBHOOKS";
    JSONErrorCodes[JSONErrorCodes["TOO_MANY_BLOCKED_USERS"] = 30059] = "TOO_MANY_BLOCKED_USERS";
    JSONErrorCodes[JSONErrorCodes["TOO_MANY_CHANNEL_PERMISSION_OVERWRITES"] = 30060] = "TOO_MANY_CHANNEL_PERMISSION_OVERWRITES";
    JSONErrorCodes[JSONErrorCodes["GUILD_CHANNELS_TOO_LARGE"] = 30061] = "GUILD_CHANNELS_TOO_LARGE";
    JSONErrorCodes[JSONErrorCodes["TOO_MANY_PUBLISHED_PRODUCT_LISTINGS"] = 30065] = "TOO_MANY_PUBLISHED_PRODUCT_LISTINGS";
    JSONErrorCodes[JSONErrorCodes["TOO_MANY_INVITE_TARGET_USERS"] = 30084] = "TOO_MANY_INVITE_TARGET_USERS";
    JSONErrorCodes[JSONErrorCodes["RESOURCE_RATE_LIMITED"] = 31002] = "RESOURCE_RATE_LIMITED";
    JSONErrorCodes[JSONErrorCodes["UNAUTHORIZED"] = 40001] = "UNAUTHORIZED";
    JSONErrorCodes[JSONErrorCodes["EMAIL_VERIFICATION_REQUIRED"] = 40002] = "EMAIL_VERIFICATION_REQUIRED";
    JSONErrorCodes[JSONErrorCodes["RATE_LIMIT_DM_OPEN"] = 40003] = "RATE_LIMIT_DM_OPEN";
    JSONErrorCodes[JSONErrorCodes["DIRECT_MESSAGES_RATE_LIMIT"] = 40003] = "DIRECT_MESSAGES_RATE_LIMIT";
    JSONErrorCodes[JSONErrorCodes["SENDING_MESSAGES_TEMPORARILY_DISABLED"] = 40004] = "SENDING_MESSAGES_TEMPORARILY_DISABLED";
    JSONErrorCodes[JSONErrorCodes["ENTITY_TOO_LARGE"] = 40005] = "ENTITY_TOO_LARGE";
    JSONErrorCodes[JSONErrorCodes["REQUEST_ENTITY_TOO_LARGE"] = 40005] = "REQUEST_ENTITY_TOO_LARGE";
    JSONErrorCodes[JSONErrorCodes["ENTITY_EMPTY"] = 40006] = "ENTITY_EMPTY";
    JSONErrorCodes[JSONErrorCodes["FEATURE_TEMPORARILY_DISABLED"] = 40006] = "FEATURE_TEMPORARILY_DISABLED";
    JSONErrorCodes[JSONErrorCodes["USER_BANNED"] = 40007] = "USER_BANNED";
    JSONErrorCodes[JSONErrorCodes["ONLY_ONE_CHANNEL_PARENT_CAN_BE_MODIFIED_AT_A_TIME"] = 40009] = "ONLY_ONE_CHANNEL_PARENT_CAN_BE_MODIFIED_AT_A_TIME";
    JSONErrorCodes[JSONErrorCodes["CONNECTION_REVOKED"] = 40012] = "CONNECTION_REVOKED";
    JSONErrorCodes[JSONErrorCodes["ONLY_CONSUMABLE_SKUS_CAN_BE_CONSUMED"] = 40018] = "ONLY_CONSUMABLE_SKUS_CAN_BE_CONSUMED";
    JSONErrorCodes[JSONErrorCodes["CAN_ONLY_DELETE_SANDBOX_ENTITLEMENTS"] = 40019] = "CAN_ONLY_DELETE_SANDBOX_ENTITLEMENTS";
    JSONErrorCodes[JSONErrorCodes["DELETE_ACCOUNT_TRANSFER_TEAM_OWNERSHIP"] = 40028] = "DELETE_ACCOUNT_TRANSFER_TEAM_OWNERSHIP";
    JSONErrorCodes[JSONErrorCodes["TARGET_USER_NOT_CONNECTED_TO_VOICE"] = 40032] = "TARGET_USER_NOT_CONNECTED_TO_VOICE";
    JSONErrorCodes[JSONErrorCodes["ALREADY_CROSSPOSTED"] = 40033] = "ALREADY_CROSSPOSTED";
    JSONErrorCodes[JSONErrorCodes["APPLICATION_COMMAND_ALREADY_EXISTS"] = 40041] = "APPLICATION_COMMAND_ALREADY_EXISTS";
    JSONErrorCodes[JSONErrorCodes["INTERACTION_FAILED_TO_SEND"] = 40043] = "INTERACTION_FAILED_TO_SEND";
    JSONErrorCodes[JSONErrorCodes["CANNOT_SEND_MESSAGES_IN_FORUM_CHANNEL"] = 40058] = "CANNOT_SEND_MESSAGES_IN_FORUM_CHANNEL";
    JSONErrorCodes[JSONErrorCodes["INTERACTION_ALREADY_ACKNOWLEDGED"] = 40060] = "INTERACTION_ALREADY_ACKNOWLEDGED";
    JSONErrorCodes[JSONErrorCodes["TAG_NAMES_MUST_BE_UNIQUE"] = 40061] = "TAG_NAMES_MUST_BE_UNIQUE";
    JSONErrorCodes[JSONErrorCodes["SERVICE_RESOURCE_RATE_LIMITED"] = 40062] = "SERVICE_RESOURCE_RATE_LIMITED";
    JSONErrorCodes[JSONErrorCodes["NON_MODERATED_TAG_REQUIRED"] = 40066] = "NON_MODERATED_TAG_REQUIRED";
    JSONErrorCodes[JSONErrorCodes["TAG_REQUIRED"] = 40067] = "TAG_REQUIRED";
    JSONErrorCodes[JSONErrorCodes["USER_QUARANTINED"] = 40068] = "USER_QUARANTINED";
    JSONErrorCodes[JSONErrorCodes["INVITES_DISABLED"] = 40069] = "INVITES_DISABLED";
    JSONErrorCodes[JSONErrorCodes["ENTITLEMENT_ALREADY_GRANTED"] = 40074] = "ENTITLEMENT_ALREADY_GRANTED";
    JSONErrorCodes[JSONErrorCodes["TOO_MANY_INTERACTION_FOLLOWUP_MESSAGES"] = 40094] = "TOO_MANY_INTERACTION_FOLLOWUP_MESSAGES";
    JSONErrorCodes[JSONErrorCodes["INVITE_TARGET_USERS_ALREADY_PROCESSING"] = 40114] = "INVITE_TARGET_USERS_ALREADY_PROCESSING";
    JSONErrorCodes[JSONErrorCodes["INVITE_TARGET_USERS_FILE_NOT_PROCESSED"] = 40115] = "INVITE_TARGET_USERS_FILE_NOT_PROCESSED";
    JSONErrorCodes[JSONErrorCodes["CLOUDFLARE_BLOCKING_REQUEST"] = 40333] = "CLOUDFLARE_BLOCKING_REQUEST";
    JSONErrorCodes[JSONErrorCodes["INVALID_ACCESS"] = 50001] = "INVALID_ACCESS";
    JSONErrorCodes[JSONErrorCodes["MISSING_ACCESS"] = 50001] = "MISSING_ACCESS";
    JSONErrorCodes[JSONErrorCodes["INVALID_ACCOUNT_TYPE"] = 50002] = "INVALID_ACCOUNT_TYPE";
    JSONErrorCodes[JSONErrorCodes["INVALID_ACTION_DM"] = 50003] = "INVALID_ACTION_DM";
    JSONErrorCodes[JSONErrorCodes["INVALID_EMBED_DISABLED"] = 50004] = "INVALID_EMBED_DISABLED";
    JSONErrorCodes[JSONErrorCodes["INVALID_MESSAGE_AUTHOR"] = 50005] = "INVALID_MESSAGE_AUTHOR";
    JSONErrorCodes[JSONErrorCodes["INVALID_MESSAGE_EMPTY"] = 50006] = "INVALID_MESSAGE_EMPTY";
    JSONErrorCodes[JSONErrorCodes["INVALID_MESSAGE_SEND_USER"] = 50007] = "INVALID_MESSAGE_SEND_USER";
    JSONErrorCodes[JSONErrorCodes["INVALID_MESSAGE_SEND_NON_TEXT"] = 50008] = "INVALID_MESSAGE_SEND_NON_TEXT";
    JSONErrorCodes[JSONErrorCodes["INVALID_MESSAGE_VERIFICATION_LEVEL"] = 50009] = "INVALID_MESSAGE_VERIFICATION_LEVEL";
    JSONErrorCodes[JSONErrorCodes["INVALID_OAUTH_APP_BOT"] = 50010] = "INVALID_OAUTH_APP_BOT";
    JSONErrorCodes[JSONErrorCodes["INVALID_OAUTH_APP_LIMIT"] = 50011] = "INVALID_OAUTH_APP_LIMIT";
    JSONErrorCodes[JSONErrorCodes["INVALID_OAUTH_STATE"] = 50012] = "INVALID_OAUTH_STATE";
    JSONErrorCodes[JSONErrorCodes["INVALID_PERMISSIONS"] = 50013] = "INVALID_PERMISSIONS";
    JSONErrorCodes[JSONErrorCodes["INVALID_TOKEN"] = 50014] = "INVALID_TOKEN";
    JSONErrorCodes[JSONErrorCodes["INVALID_NOTE"] = 50015] = "INVALID_NOTE";
    JSONErrorCodes[JSONErrorCodes["INVALID_BULK_DELETE_COUNT"] = 50016] = "INVALID_BULK_DELETE_COUNT";
    JSONErrorCodes[JSONErrorCodes["INVALID_MFA_LEVEL"] = 50017] = "INVALID_MFA_LEVEL";
    JSONErrorCodes[JSONErrorCodes["INVALID_PASSWORD"] = 50018] = "INVALID_PASSWORD";
    JSONErrorCodes[JSONErrorCodes["INVALID_PIN_MESSAGE_CHANNEL"] = 50019] = "INVALID_PIN_MESSAGE_CHANNEL";
    JSONErrorCodes[JSONErrorCodes["INVALID_INVITE_CODE"] = 50020] = "INVALID_INVITE_CODE";
    JSONErrorCodes[JSONErrorCodes["CANNOT_EXECUTE_ON_SYSTEM_MESSAGE"] = 50021] = "CANNOT_EXECUTE_ON_SYSTEM_MESSAGE";
    JSONErrorCodes[JSONErrorCodes["INVALID_PHONE_NUMBER"] = 50022] = "INVALID_PHONE_NUMBER";
    JSONErrorCodes[JSONErrorCodes["INVALID_CLIENT_ID"] = 50023] = "INVALID_CLIENT_ID";
    JSONErrorCodes[JSONErrorCodes["INVALID_CHANNEL_TYPE"] = 50024] = "INVALID_CHANNEL_TYPE";
    JSONErrorCodes[JSONErrorCodes["INVALID_OAUTH2_ACCESS_TOKEN"] = 50025] = "INVALID_OAUTH2_ACCESS_TOKEN";
    JSONErrorCodes[JSONErrorCodes["INVALID_OAUTH2_MISSING_SCOPE"] = 50026] = "INVALID_OAUTH2_MISSING_SCOPE";
    JSONErrorCodes[JSONErrorCodes["INVALID_WEBHOOK_TOKEN"] = 50027] = "INVALID_WEBHOOK_TOKEN";
    JSONErrorCodes[JSONErrorCodes["INVALID_ROLE"] = 50028] = "INVALID_ROLE";
    JSONErrorCodes[JSONErrorCodes["INVALID_RECIPIENTS"] = 50033] = "INVALID_RECIPIENTS";
    JSONErrorCodes[JSONErrorCodes["BULK_DELETE_MESSAGE_TOO_OLD"] = 50034] = "BULK_DELETE_MESSAGE_TOO_OLD";
    JSONErrorCodes[JSONErrorCodes["INVALID_FORM_BODY"] = 50035] = "INVALID_FORM_BODY";
    JSONErrorCodes[JSONErrorCodes["INVITE_ACCEPTED_TO_GUILD_NOT_CONTAINING_BOT"] = 50036] = "INVITE_ACCEPTED_TO_GUILD_NOT_CONTAINING_BOT";
    JSONErrorCodes[JSONErrorCodes["INVALID_ACTIVITY_ACTION"] = 50039] = "INVALID_ACTIVITY_ACTION";
    JSONErrorCodes[JSONErrorCodes["INVALID_API_VERSION"] = 50041] = "INVALID_API_VERSION";
    JSONErrorCodes[JSONErrorCodes["INVALID_FILE_ASSET_SIZE"] = 50045] = "INVALID_FILE_ASSET_SIZE";
    JSONErrorCodes[JSONErrorCodes["INVALID_FILE_ASSET"] = 50046] = "INVALID_FILE_ASSET";
    JSONErrorCodes[JSONErrorCodes["INVALID_GIFT_REDEMPTION_EXHAUSTED"] = 50050] = "INVALID_GIFT_REDEMPTION_EXHAUSTED";
    JSONErrorCodes[JSONErrorCodes["INVALID_GIFT_REDEMPTION_OWNED"] = 50051] = "INVALID_GIFT_REDEMPTION_OWNED";
    JSONErrorCodes[JSONErrorCodes["INVALID_GIFT_SELF_REDEMPTION"] = 50054] = "INVALID_GIFT_SELF_REDEMPTION";
    JSONErrorCodes[JSONErrorCodes["INVALID_GUILD"] = 50055] = "INVALID_GUILD";
    JSONErrorCodes[JSONErrorCodes["INVALID_SKU"] = 50057] = "INVALID_SKU";
    JSONErrorCodes[JSONErrorCodes["INVALID_REQUEST_ORIGIN"] = 50067] = "INVALID_REQUEST_ORIGIN";
    JSONErrorCodes[JSONErrorCodes["INVALID_MESSAGE_TYPE"] = 50068] = "INVALID_MESSAGE_TYPE";
    JSONErrorCodes[JSONErrorCodes["PAYMENT_SOURCE_REQUIRED"] = 50070] = "PAYMENT_SOURCE_REQUIRED";
    JSONErrorCodes[JSONErrorCodes["CANNOT_MODIFY_SYSTEM_WEBHOOK"] = 50073] = "CANNOT_MODIFY_SYSTEM_WEBHOOK";
    JSONErrorCodes[JSONErrorCodes["CANNOT_DELETE_COMMUNITY_REQUIRED_CHANNEL"] = 50074] = "CANNOT_DELETE_COMMUNITY_REQUIRED_CHANNEL";
    JSONErrorCodes[JSONErrorCodes["CANNOT_EDIT_MESSAGE_STICKERS"] = 50080] = "CANNOT_EDIT_MESSAGE_STICKERS";
    JSONErrorCodes[JSONErrorCodes["INVALID_STICKER_SENT"] = 50081] = "INVALID_STICKER_SENT";
    JSONErrorCodes[JSONErrorCodes["THREAD_ARCHIVED"] = 50083] = "THREAD_ARCHIVED";
    JSONErrorCodes[JSONErrorCodes["INVALID_THREAD_NOTIFICATION_SETTINGS"] = 50084] = "INVALID_THREAD_NOTIFICATION_SETTINGS";
    JSONErrorCodes[JSONErrorCodes["BEFORE_EARLIER_THAN_THREAD_CREATION_DATE"] = 50085] = "BEFORE_EARLIER_THAN_THREAD_CREATION_DATE";
    JSONErrorCodes[JSONErrorCodes["COMMUNITY_CHANNELS_MUST_BE_TEXT"] = 50086] = "COMMUNITY_CHANNELS_MUST_BE_TEXT";
    JSONErrorCodes[JSONErrorCodes["GUILD_SCHEDULED_EVENT_ENTITY_TYPE_MISMATCH"] = 50091] = "GUILD_SCHEDULED_EVENT_ENTITY_TYPE_MISMATCH";
    JSONErrorCodes[JSONErrorCodes["INVALID_COUNTRY_CODE"] = 50095] = "INVALID_COUNTRY_CODE";
    JSONErrorCodes[JSONErrorCodes["INVALID_CANNOT_FRIEND_SELF"] = 50096] = "INVALID_CANNOT_FRIEND_SELF";
    JSONErrorCodes[JSONErrorCodes["INVALID_GIFT_REDEMPTION_FRAUD_REJECTED"] = 50097] = "INVALID_GIFT_REDEMPTION_FRAUD_REJECTED";
    JSONErrorCodes[JSONErrorCodes["MONETIZATION_REQUIRED"] = 50097] = "MONETIZATION_REQUIRED";
    JSONErrorCodes[JSONErrorCodes["BOOSTS_REQUIRED"] = 50101] = "BOOSTS_REQUIRED";
    JSONErrorCodes[JSONErrorCodes["INVALID_USER_SETTINGS_DATA"] = 50105] = "INVALID_USER_SETTINGS_DATA";
    JSONErrorCodes[JSONErrorCodes["INVALID_ACTIVITY_LAUNCH_NO_ACCESS"] = 50106] = "INVALID_ACTIVITY_LAUNCH_NO_ACCESS";
    JSONErrorCodes[JSONErrorCodes["INVALID_ACTIVITY_LAUNCH_PREMIUM_TIER"] = 50107] = "INVALID_ACTIVITY_LAUNCH_PREMIUM_TIER";
    JSONErrorCodes[JSONErrorCodes["INVALID_ACTIVITY_LAUNCH_CONCURRENT_ACTIVITIES"] = 50108] = "INVALID_ACTIVITY_LAUNCH_CONCURRENT_ACTIVITIES";
    JSONErrorCodes[JSONErrorCodes["INVALID_JSON"] = 50109] = "INVALID_JSON";
    JSONErrorCodes[JSONErrorCodes["INVALID_PROVIDED_FILE"] = 50110] = "INVALID_PROVIDED_FILE";
    JSONErrorCodes[JSONErrorCodes["INVALID_PROVIDED_FILE_TYPE"] = 50123] = "INVALID_PROVIDED_FILE_TYPE";
    JSONErrorCodes[JSONErrorCodes["INVALID_PROVIDED_FILE_DURATION"] = 50124] = "INVALID_PROVIDED_FILE_DURATION";
    JSONErrorCodes[JSONErrorCodes["OWNER_CANNOT_BE_PENDING_MEMBER"] = 50131] = "OWNER_CANNOT_BE_PENDING_MEMBER";
    JSONErrorCodes[JSONErrorCodes["OWNERSHIP_CANNOT_BE_TRANSFERRED_TO_BOT"] = 50132] = "OWNERSHIP_CANNOT_BE_TRANSFERRED_TO_BOT";
    JSONErrorCodes[JSONErrorCodes["INVALID_FILE_ASSET_SIZE_RESIZE_GIF"] = 50138] = "INVALID_FILE_ASSET_SIZE_RESIZE_GIF";
    JSONErrorCodes[JSONErrorCodes["CANNOT_MIX_SUBSCRIPTION_AND_NON_SUBSCRIPTION_ROLES"] = 50144] = "CANNOT_MIX_SUBSCRIPTION_AND_NON_SUBSCRIPTION_ROLES";
    JSONErrorCodes[JSONErrorCodes["CANNOT_CONVERT_BETWEEN_PREMIUM_AND_NORMAL_EMOJI"] = 50145] = "CANNOT_CONVERT_BETWEEN_PREMIUM_AND_NORMAL_EMOJI";
    JSONErrorCodes[JSONErrorCodes["UPLOADED_FILE_NOT_FOUND"] = 50146] = "UPLOADED_FILE_NOT_FOUND";
    JSONErrorCodes[JSONErrorCodes["INVALID_SPECIFIED_EMOJI"] = 50151] = "INVALID_SPECIFIED_EMOJI";
    JSONErrorCodes[JSONErrorCodes["INVALID_ACTIVITY_LAUNCH_AFK_CHANNEL"] = 50148] = "INVALID_ACTIVITY_LAUNCH_AFK_CHANNEL";
    JSONErrorCodes[JSONErrorCodes["VOICE_MESSAGES_DO_NOT_SUPPORT_ADDITIONAL_CONTENT"] = 50159] = "VOICE_MESSAGES_DO_NOT_SUPPORT_ADDITIONAL_CONTENT";
    JSONErrorCodes[JSONErrorCodes["VOICE_MESSAGES_MUST_HAVE_A_SINGLE_AUDIO_ATTACHMENT"] = 50160] = "VOICE_MESSAGES_MUST_HAVE_A_SINGLE_AUDIO_ATTACHMENT";
    JSONErrorCodes[JSONErrorCodes["VOICE_MESSAGES_MUST_HAVE_SUPPORTING_METADATA"] = 50161] = "VOICE_MESSAGES_MUST_HAVE_SUPPORTING_METADATA";
    JSONErrorCodes[JSONErrorCodes["VOICE_MESSAGES_CANNOT_BE_EDITED"] = 50162] = "VOICE_MESSAGES_CANNOT_BE_EDITED";
    JSONErrorCodes[JSONErrorCodes["CANNOT_DELETE_GUILD_SUBSCRIPTION_INTEGRATION"] = 50163] = "CANNOT_DELETE_GUILD_SUBSCRIPTION_INTEGRATION";
    JSONErrorCodes[JSONErrorCodes["NEW_OWNER_INELIGIBLE_FOR_SERVER_SUBSCRIPTION"] = 50164] = "NEW_OWNER_INELIGIBLE_FOR_SERVER_SUBSCRIPTION";
    JSONErrorCodes[JSONErrorCodes["INVALID_ACTIVITY_LAUNCH_AGE_GATED"] = 50165] = "INVALID_ACTIVITY_LAUNCH_AGE_GATED";
    JSONErrorCodes[JSONErrorCodes["CANNOT_SEND_VOICE_EFFECT_WHILE_MUTED_DEAFENED_OR_SUPPRESSED"] = 50167] = "CANNOT_SEND_VOICE_EFFECT_WHILE_MUTED_DEAFENED_OR_SUPPRESSED";
    JSONErrorCodes[JSONErrorCodes["CANNOT_SEND_VOICE_MESSAGES_IN_CHANNEL"] = 50173] = "CANNOT_SEND_VOICE_MESSAGES_IN_CHANNEL";
    JSONErrorCodes[JSONErrorCodes["USER_MUST_FIRST_BE_VERIFIED"] = 50178] = "USER_MUST_FIRST_BE_VERIFIED";
    JSONErrorCodes[JSONErrorCodes["PROVIDED_FILE_HAS_INVALID_DURATION"] = 50192] = "PROVIDED_FILE_HAS_INVALID_DURATION";
    JSONErrorCodes[JSONErrorCodes["INVALID_SKU_ATTACHMENT_NO_ARCHIVES"] = 50186] = "INVALID_SKU_ATTACHMENT_NO_ARCHIVES";
    JSONErrorCodes[JSONErrorCodes["INVITE_EXPIRED"] = 50270] = "INVITE_EXPIRED";
    JSONErrorCodes[JSONErrorCodes["INVALID_MESSAGE_SEND_USER_NO_MUTUAL_GUILDS"] = 50278] = "INVALID_MESSAGE_SEND_USER_NO_MUTUAL_GUILDS";
    JSONErrorCodes[JSONErrorCodes["NO_PERMISSION_TO_SEND_STICKER"] = 50600] = "NO_PERMISSION_TO_SEND_STICKER";
    JSONErrorCodes[JSONErrorCodes["MFA_ENABLED"] = 60001] = "MFA_ENABLED";
    JSONErrorCodes[JSONErrorCodes["MFA_DISABLED"] = 60002] = "MFA_DISABLED";
    JSONErrorCodes[JSONErrorCodes["MFA_REQUIRED"] = 60003] = "MFA_REQUIRED";
    JSONErrorCodes[JSONErrorCodes["MFA_UNVERIFIED"] = 60004] = "MFA_UNVERIFIED";
    JSONErrorCodes[JSONErrorCodes["MFA_INVALID_SECRET"] = 60005] = "MFA_INVALID_SECRET";
    JSONErrorCodes[JSONErrorCodes["MFA_INVALID_TICKET"] = 60006] = "MFA_INVALID_TICKET";
    JSONErrorCodes[JSONErrorCodes["MFA_INVALID_CODE"] = 60008] = "MFA_INVALID_CODE";
    JSONErrorCodes[JSONErrorCodes["MFA_INVALID_SESSION"] = 60009] = "MFA_INVALID_SESSION";
    JSONErrorCodes[JSONErrorCodes["PHONE_NUMBER_UNABLE_TO_SEND"] = 70003] = "PHONE_NUMBER_UNABLE_TO_SEND";
    JSONErrorCodes[JSONErrorCodes["PHONE_VERIFICATION_REQUIRED"] = 70007] = "PHONE_VERIFICATION_REQUIRED";
    JSONErrorCodes[JSONErrorCodes["RELATIONSHIP_INCOMING_DISABLED"] = 80000] = "RELATIONSHIP_INCOMING_DISABLED";
    JSONErrorCodes[JSONErrorCodes["RELATIONSHIP_INCOMING_BLOCKED"] = 80001] = "RELATIONSHIP_INCOMING_BLOCKED";
    JSONErrorCodes[JSONErrorCodes["RELATIONSHIP_INVALID_USER_BOT"] = 80002] = "RELATIONSHIP_INVALID_USER_BOT";
    JSONErrorCodes[JSONErrorCodes["RELATIONSHIP_INVALID_SELF"] = 80003] = "RELATIONSHIP_INVALID_SELF";
    JSONErrorCodes[JSONErrorCodes["RELATIONSHIP_INVALID_DISCORD_TAG"] = 80004] = "RELATIONSHIP_INVALID_DISCORD_TAG";
    JSONErrorCodes[JSONErrorCodes["RELATIONSHIP_ALREADY_FRIENDS"] = 80007] = "RELATIONSHIP_ALREADY_FRIENDS";
    JSONErrorCodes[JSONErrorCodes["REACTION_BLOCKED"] = 90001] = "REACTION_BLOCKED";
    JSONErrorCodes[JSONErrorCodes["USER_CANNOT_USE_BURST_REACTIONS"] = 90002] = "USER_CANNOT_USE_BURST_REACTIONS";
    JSONErrorCodes[JSONErrorCodes["INVALID_GIFT_REDEMPTION_SUBSCRIPTION_MANAGED"] = 100021] = "INVALID_GIFT_REDEMPTION_SUBSCRIPTION_MANAGED";
    JSONErrorCodes[JSONErrorCodes["INVALID_GIFT_REDEMPTION_SUBSCRIPTION_INCOMPATIBLE"] = 100023] = "INVALID_GIFT_REDEMPTION_SUBSCRIPTION_INCOMPATIBLE";
    JSONErrorCodes[JSONErrorCodes["INVALID_GIFT_REDEMPTION_INVOICE_OPEN"] = 100024] = "INVALID_GIFT_REDEMPTION_INVOICE_OPEN";
    JSONErrorCodes[JSONErrorCodes["INELIGIBLE_FOR_SUBSCRIPTION"] = 100053] = "INELIGIBLE_FOR_SUBSCRIPTION";
    JSONErrorCodes[JSONErrorCodes["BILLING_NON_REFUNDABLE_PAYMENT_SOURCE"] = 100060] = "BILLING_NON_REFUNDABLE_PAYMENT_SOURCE";
    JSONErrorCodes[JSONErrorCodes["INDEX_NOT_YET_AVAILABLE"] = 110000] = "INDEX_NOT_YET_AVAILABLE";
    JSONErrorCodes[JSONErrorCodes["APPLICATION_NOT_AVAILABLE"] = 110001] = "APPLICATION_NOT_AVAILABLE";
    JSONErrorCodes[JSONErrorCodes["LISTING_ALREADY_JOINED"] = 120000] = "LISTING_ALREADY_JOINED";
    JSONErrorCodes[JSONErrorCodes["LISTING_TOO_MANY_MEMBERS"] = 120001] = "LISTING_TOO_MANY_MEMBERS";
    JSONErrorCodes[JSONErrorCodes["LISTING_JOIN_BLOCKED"] = 120002] = "LISTING_JOIN_BLOCKED";
    JSONErrorCodes[JSONErrorCodes["API_RESOURCE_IS_CURRENTLY_OVERLOADED"] = 130000] = "API_RESOURCE_IS_CURRENTLY_OVERLOADED";
    JSONErrorCodes[JSONErrorCodes["STAGE_ALREADY_OPEN"] = 150006] = "STAGE_ALREADY_OPEN";
    JSONErrorCodes[JSONErrorCodes["CANNOT_REPLY_WITHOUT_READ_MESSAGE_HISTORY"] = 160002] = "CANNOT_REPLY_WITHOUT_READ_MESSAGE_HISTORY";
    JSONErrorCodes[JSONErrorCodes["THREAD_ALREADY_CREATED_FOR_MESSAGE"] = 160004] = "THREAD_ALREADY_CREATED_FOR_MESSAGE";
    JSONErrorCodes[JSONErrorCodes["THREAD_IS_LOCKED"] = 160005] = "THREAD_IS_LOCKED";
    JSONErrorCodes[JSONErrorCodes["TOO_MANY_THREADS"] = 160006] = "TOO_MANY_THREADS";
    JSONErrorCodes[JSONErrorCodes["TOO_MANY_ANNOUNCEMENT_THREADS"] = 160007] = "TOO_MANY_ANNOUNCEMENT_THREADS";
    JSONErrorCodes[JSONErrorCodes["CANNOT_REFERENCE_WITHOUT_READ_MESSAGE_HISTORY"] = 160009] = "CANNOT_REFERENCE_WITHOUT_READ_MESSAGE_HISTORY";
    JSONErrorCodes[JSONErrorCodes["NSFW_CHANNEL_MESSAGE_REFERENCE_NOT_ALLOWED"] = 160010] = "NSFW_CHANNEL_MESSAGE_REFERENCE_NOT_ALLOWED";
    JSONErrorCodes[JSONErrorCodes["CANNOT_FORWARD_MESSAGE_WITH_UNREADABLE_CONTENT"] = 160014] = "CANNOT_FORWARD_MESSAGE_WITH_UNREADABLE_CONTENT";
    JSONErrorCodes[JSONErrorCodes["INVALID_LOTTIE_JSON"] = 170001] = "INVALID_LOTTIE_JSON";
    JSONErrorCodes[JSONErrorCodes["UPLOADED_LOTTIE_RASTERIZED"] = 170002] = "UPLOADED_LOTTIE_RASTERIZED";
    JSONErrorCodes[JSONErrorCodes["STICKER_MAXIMUM_FRAMERATE_EXCEEDED"] = 170003] = "STICKER_MAXIMUM_FRAMERATE_EXCEEDED";
    JSONErrorCodes[JSONErrorCodes["STICKER_FRAME_COUNT_EXCEEDS_MAXIMUM"] = 170004] = "STICKER_FRAME_COUNT_EXCEEDS_MAXIMUM";
    JSONErrorCodes[JSONErrorCodes["LOTTIE_ANIMATION_MAXIMUM_DIMENSIONS_EXCEEDED"] = 170005] = "LOTTIE_ANIMATION_MAXIMUM_DIMENSIONS_EXCEEDED";
    JSONErrorCodes[JSONErrorCodes["STICKER_FRAME_RATE_TOO_SMALL_OR_LARGE"] = 170006] = "STICKER_FRAME_RATE_TOO_SMALL_OR_LARGE";
    JSONErrorCodes[JSONErrorCodes["STICKER_ANIMATION_DURATION_TOO_LONG"] = 170007] = "STICKER_ANIMATION_DURATION_TOO_LONG";
    JSONErrorCodes[JSONErrorCodes["POGGERMODE_TEMPORARILY_DISABLED"] = 170008] = "POGGERMODE_TEMPORARILY_DISABLED";
    JSONErrorCodes[JSONErrorCodes["CANNOT_UPDATE_FINISHED_EVENT"] = 180000] = "CANNOT_UPDATE_FINISHED_EVENT";
    JSONErrorCodes[JSONErrorCodes["FAILED_TO_CREATE_STAGE_INSTANCE"] = 180002] = "FAILED_TO_CREATE_STAGE_INSTANCE";
    JSONErrorCodes[JSONErrorCodes["AUTOMOD_MESSAGE_BLOCKED"] = 200000] = "AUTOMOD_MESSAGE_BLOCKED";
    JSONErrorCodes[JSONErrorCodes["AUTOMOD_TITLE_BLOCKED"] = 200001] = "AUTOMOD_TITLE_BLOCKED";
    JSONErrorCodes[JSONErrorCodes["AUTOMOD_INVALID_RUST_SERVICE_RESPONSE"] = 200002] = "AUTOMOD_INVALID_RUST_SERVICE_RESPONSE";
    JSONErrorCodes[JSONErrorCodes["MONETIZATION_TERMS_NOT_ACCEPTED"] = 210003] = "MONETIZATION_TERMS_NOT_ACCEPTED";
    JSONErrorCodes[JSONErrorCodes["TWO_FA_NOT_ENABLED"] = 210011] = "TWO_FA_NOT_ENABLED";
    JSONErrorCodes[JSONErrorCodes["GUILD_PRODUCT_LISTING_CANNOT_PUBLISH_WITHOUT_BENEFIT"] = 210021] = "GUILD_PRODUCT_LISTING_CANNOT_PUBLISH_WITHOUT_BENEFIT";
    JSONErrorCodes[JSONErrorCodes["CREATOR_MONETIZATION_PAYMENT_TEAM_REQUIRED"] = 210026] = "CREATOR_MONETIZATION_PAYMENT_TEAM_REQUIRED";
    JSONErrorCodes[JSONErrorCodes["CREATOR_MONETIZATION_PAYMENT_ACCOUNT_VERIFICATION_REQUIRED"] = 210027] = "CREATOR_MONETIZATION_PAYMENT_ACCOUNT_VERIFICATION_REQUIRED";
    JSONErrorCodes[JSONErrorCodes["WEBHOOKS_POSTED_TO_FORUM_CHANNELS_MUST_HAVE_THREAD_NAME_OR_THREAD_ID"] = 220001] = "WEBHOOKS_POSTED_TO_FORUM_CHANNELS_MUST_HAVE_THREAD_NAME_OR_THREAD_ID";
    JSONErrorCodes[JSONErrorCodes["WEBHOOKS_POSTED_TO_FORUM_CHANNELS_CANNOT_HAVE_BOTH_THREAD_NAME_AND_THREAD_ID"] = 220002] = "WEBHOOKS_POSTED_TO_FORUM_CHANNELS_CANNOT_HAVE_BOTH_THREAD_NAME_AND_THREAD_ID";
    JSONErrorCodes[JSONErrorCodes["WEBHOOKS_CAN_ONLY_CREATE_THREADS_IN_FORUM_CHANNELS"] = 220003] = "WEBHOOKS_CAN_ONLY_CREATE_THREADS_IN_FORUM_CHANNELS";
    JSONErrorCodes[JSONErrorCodes["WEBHOOK_SERVICES_CANNOT_BE_USED_IN_FORUM_CHANNELS"] = 220004] = "WEBHOOK_SERVICES_CANNOT_BE_USED_IN_FORUM_CHANNELS";
    JSONErrorCodes[JSONErrorCodes["MESSAGE_BLOCKED_BY_HARMFUL_LINKS_FILTER"] = 220005] = "MESSAGE_BLOCKED_BY_HARMFUL_LINKS_FILTER";
    JSONErrorCodes[JSONErrorCodes["HARMFUL_LINK_MESSAGE_BLOCKED"] = 240000] = "HARMFUL_LINK_MESSAGE_BLOCKED";
    JSONErrorCodes[JSONErrorCodes["CLYDE_CONSENT_REQUIRED"] = 310000] = "CLYDE_CONSENT_REQUIRED";
    JSONErrorCodes[JSONErrorCodes["CLYDE_UNSAFE_PERSONALITY"] = 310003] = "CLYDE_UNSAFE_PERSONALITY";
    JSONErrorCodes[JSONErrorCodes["USER_LIMITED_ACCESS_DEFAULT"] = 340000] = "USER_LIMITED_ACCESS_DEFAULT";
    JSONErrorCodes[JSONErrorCodes["USER_FRIEND_REQUEST_LIMITED_ACCESS"] = 340007] = "USER_FRIEND_REQUEST_LIMITED_ACCESS";
    JSONErrorCodes[JSONErrorCodes["USER_GUILD_JOIN_LIMITED_ACCESS"] = 340015] = "USER_GUILD_JOIN_LIMITED_ACCESS";
    JSONErrorCodes[JSONErrorCodes["USER_LIMITED_ACCESS_MAX"] = 349999] = "USER_LIMITED_ACCESS_MAX";
    JSONErrorCodes[JSONErrorCodes["CANNOT_ENABLE_ONBOARDING_REQUIREMENTS_NOT_MET"] = 350000] = "CANNOT_ENABLE_ONBOARDING_REQUIREMENTS_NOT_MET";
    JSONErrorCodes[JSONErrorCodes["CANNOT_ENABLE_ONBOARDING_BELOW_REQUIREMENTS"] = 350001] = "CANNOT_ENABLE_ONBOARDING_BELOW_REQUIREMENTS";
    JSONErrorCodes[JSONErrorCodes["GUILD_LIMITED_ACCESS_DEFAULT"] = 400000] = "GUILD_LIMITED_ACCESS_DEFAULT";
    JSONErrorCodes[JSONErrorCodes["GUILD_FILE_UPLOAD_RATE_LIMITED_ACCESS"] = 400001] = "GUILD_FILE_UPLOAD_RATE_LIMITED_ACCESS";
    JSONErrorCodes[JSONErrorCodes["GUILD_JOIN_INVITE_LIMITED_ACCESS"] = 400002] = "GUILD_JOIN_INVITE_LIMITED_ACCESS";
    JSONErrorCodes[JSONErrorCodes["GUILD_GO_LIVE_LIMITED_ACCESS"] = 400003] = "GUILD_GO_LIVE_LIMITED_ACCESS";
    JSONErrorCodes[JSONErrorCodes["GUILD_LIMITED_ACCESS_MAX"] = 409999] = "GUILD_LIMITED_ACCESS_MAX";
    JSONErrorCodes[JSONErrorCodes["FAILED_TO_BAN_USERS"] = 500000] = "FAILED_TO_BAN_USERS";
    JSONErrorCodes[JSONErrorCodes["POLL_VOTING_BLOCKED"] = 520000] = "POLL_VOTING_BLOCKED";
    JSONErrorCodes[JSONErrorCodes["POLL_EXPIRED"] = 520001] = "POLL_EXPIRED";
    JSONErrorCodes[JSONErrorCodes["INVALID_CHANNEL_TYPE_FOR_POLL_CREATION"] = 520002] = "INVALID_CHANNEL_TYPE_FOR_POLL_CREATION";
    JSONErrorCodes[JSONErrorCodes["CANNOT_EDIT_POLL_MESSAGE"] = 520003] = "CANNOT_EDIT_POLL_MESSAGE";
    JSONErrorCodes[JSONErrorCodes["CANNOT_USE_AN_EMOJI_INCLUDED_WITH_THE_POLL"] = 520004] = "CANNOT_USE_AN_EMOJI_INCLUDED_WITH_THE_POLL";
    JSONErrorCodes[JSONErrorCodes["CANNOT_EXPIRE_A_NON_POLL_MESSAGE"] = 520006] = "CANNOT_EXPIRE_A_NON_POLL_MESSAGE";
    JSONErrorCodes[JSONErrorCodes["POLL_IS_ALREADY_EXPIRED"] = 520007] = "POLL_IS_ALREADY_EXPIRED";
    JSONErrorCodes[JSONErrorCodes["APPLICATION_PROVISIONAL_ACCOUNTS_NOT_GRANTED"] = 530000] = "APPLICATION_PROVISIONAL_ACCOUNTS_NOT_GRANTED";
    JSONErrorCodes[JSONErrorCodes["JWT_TOKEN_EXPIRED"] = 530001] = "JWT_TOKEN_EXPIRED";
    JSONErrorCodes[JSONErrorCodes["JWT_TOKEN_ISSUER_MISMATCH"] = 530002] = "JWT_TOKEN_ISSUER_MISMATCH";
    JSONErrorCodes[JSONErrorCodes["JWT_TOKEN_AUDIENCE_MISMATCH"] = 530003] = "JWT_TOKEN_AUDIENCE_MISMATCH";
    JSONErrorCodes[JSONErrorCodes["JWT_TOKEN_ISSUED_TOO_LONG_AGO"] = 530004] = "JWT_TOKEN_ISSUED_TOO_LONG_AGO";
    JSONErrorCodes[JSONErrorCodes["UNIQUE_USERNAME_GENERATION_FAILED"] = 530006] = "UNIQUE_USERNAME_GENERATION_FAILED";
    JSONErrorCodes[JSONErrorCodes["CLIENT_SECRET_INVALID"] = 530007] = "CLIENT_SECRET_INVALID";
})(JSONErrorCodes || (exports.JSONErrorCodes = JSONErrorCodes = {}));
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiQ29uc3RhbnRzLmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiLi4vLi4vbGliL0NvbnN0YW50cy50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7O0FBQUEsMkVBQWtDO0FBbUJyQixRQUFBLGVBQWUsR0FBRyxFQUFFLENBQUM7QUFDckIsUUFBQSxZQUFZLEdBQUcsRUFBRSxDQUFDO0FBQ2xCLFFBQUEsUUFBUSxHQUFHLHFCQUFxQixDQUFDO0FBQ2pDLFFBQUEsT0FBTyxHQUFHLEdBQUcsZ0JBQVEsU0FBUyxvQkFBWSxFQUFFLENBQUM7QUFDN0MsUUFBQSxPQUFPLEdBQUcsc0JBQUcsQ0FBQyxPQUFPLENBQUM7QUFDdEIsUUFBQSxVQUFVLEdBQUcsV0FBVyxlQUFPLHlDQUF5QyxDQUFDO0FBQ3pFLFFBQUEsaUJBQWlCLEdBQUc7SUFDN0IsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxHQUFHO0lBQzNELEdBQUcsRUFBRSxHQUFHLEVBQUUsR0FBRyxFQUFFLEdBQUcsRUFBRSxHQUFHLEVBQUUsR0FBRyxFQUFFLEdBQUcsRUFBRSxHQUFHLEVBQUUsR0FBRyxFQUFFLEdBQUcsRUFBRSxJQUFJLEVBQUUsSUFBSSxFQUFFLElBQUk7SUFDbEUsSUFBSSxFQUFFLElBQUksRUFBRSxJQUFJO0NBQ25CLENBQUM7QUFFVyxRQUFBLFdBQVcsR0FBRztJQUN2QixLQUFLO0lBQ0wsTUFBTTtJQUNOLEtBQUs7SUFDTCxPQUFPO0lBQ1AsUUFBUTtDQUNGLENBQUM7QUFHRSxRQUFBLFlBQVksR0FBRztJQUN4QixLQUFLO0lBQ0wsTUFBTTtJQUNOLEtBQUs7SUFDTCxNQUFNO0lBQ04sS0FBSztDQUNDLENBQUM7QUFLWCxJQUFZLFlBT1g7QUFQRCxXQUFZLFlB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eUVBQXNCLENBQUE7SUFDdEIseUVBQXNCLENBQUE7SUFDdEIsMkVBQXVCLENBQUE7SUFDdkIsMkdBQXVDLENBQUE7SUFDdkMsNkZBQWdDLENBQUE7SUFDaEMsaUZBQTBCLENBQUE7SUFDMUIsMkVBQXVCLENBQUE7SUFDdkIsaUlBQWtELENBQUE7SUFDbEQsMkZBQStCLENBQUE7SUFDL0IsdUhBQTZDLENBQUE7SUFDN0MsNkVBQXdCLENBQUE7SUFDeEIsdUZBQTZCLENBQUE7SUFDN0IscUZBQTRCLENBQUE7SUFDNUIscUdBQW9DLENBQUE7SUFDcEMscUZBQTRCLENBQUE7SUFDNUIsNkhBQWdELENBQUE7SUFDaEQsMkZBQStCLENBQUE7SUFDL0IsMkhBQStDLENBQUE7SUFDL0MsdUdBQXFDLENBQUE7SUFDckMseUdBQXNDLENBQUE7SUFDdEMsbUhBQTJDLENBQUE7SUFDM0MscUVBQW9CLENBQUE7SUFDcEIseUVBQXNCLENBQUE7SUFDdEIsNkdBQXdDLENBQUE7SUFDeEMscUdBQW9DLENBQUE7SUFDcEMsMkVBQXVCLENBQUE7SUFDdkIseUdBQXNDLENBQUE7SUFDdEMsdUVBQXFCLENBQUE7SUFDckIsNkdBQXdDLENBQUE7SUFDeEMsdUZBQTZCLENBQUE7SUFDN0IsK0VBQXlCLENBQUE7SUFDekIsMkdBQXVDLENBQUE7SUFDdkMsMkdBQXVDLENBQUE7SUFDdkMsK0VBQXlCLENBQUE7SUFDekIseUdBQXNDLENBQUE7SUFDdEMseUZBQThCLENBQUE7SUFDOUIsbUZBQTJCLENBQUE7SUFDM0IscUhBQTRDLENBQUE7SUFDNUMsaUZBQTBCLENBQUE7SUFDMUIscUVBQW9CLENBQUE7SUFDcEIsK0ZBQWlDLENBQUE7SUFDakMsMkZBQStCLENBQUE7SUFDL0IsaUZBQTBCLENBQUE7SUFDMUIsK0hBQWlELENBQUE7SUFDakQsK0hBQWlELENBQUE7SUFDakQsNkhBQWdELENBQUE7SUFDaEQsNkdBQXdDLENBQUE7SUFDeEMsNkVBQXdCLENBQUE7SUFDeEIsK0VBQXlCLENBQUE7SUFDekIsK0ZBQWlDLENBQUE7SUFDakMscUZBQTRCLENBQUE7SUFDNUIsdUZBQTZCLENBQUE7SUFDN0IsNkZBQWdDLENBQUE7SUFDaEMsaUZBQTBCLENBQUE7SUFDMUIsMkVBQXVCLENBQUE7SUFDdkIsbUZBQTJCLENBQUE7SUFDM0IsNkZBQWdDLENBQUE7SUFDaEMsaUZBQTBCLENBQUE7SUFDMUIsdUZBQTZCLENBQUE7SUFDN0IsK0VBQXlCLENBQUE7SUFDekIsNkZBQWdDLENBQUE7SUFDaEMsaUZBQTBCLENBQUE7SUFDMUIsK0ZBQWlDLENBQUE7SUFDakMsbUdBQW1DLENBQUE7SUFDbkMsbUdBQW1DLENBQUE7SUFDbkMseUdBQXNDLENBQUE7SUFDdEMsNkZBQWdDLENBQUE7SUFDaEMsdUhBQTZDLENBQUE7SUFDN0MscUhBQTRDLENBQUE7SUFDNUMsdUZBQTZCLENBQUE7SUFDN0IscUlBQW9ELENBQUE7SUFDcEQsaUZBQTBCLENBQUE7SUFDMUIsNkZBQWdDLENBQUE7SUFDaEMsMkhBQStDLENBQUE7SUFDL0MsbUdBQW1DLENBQUE7SUFDbkMseUpBQThELENBQUE7SUFDOUQsNkZBQWdDLENBQUE7SUFDaEMscUZBQTRCLENBQUE7SUFDNUIsK0VBQXlCLENBQUE7SUFDekIsNkZBQWdDLENBQUE7SUFDaEMsNkZBQWdDLENBQUE7SUFDaEMsMkZBQStCLENBQUE7SUFDL0IsMkhBQStDLENBQUE7SUFDL0MsK0ZBQWlDLENBQUE7SUFDakMscUhBQTRDLENBQUE7SUFDNUMsdUdBQXFDLENBQUE7SUFDckMseUZBQThCLENBQUE7SUFDOUIsdUVBQXFCLENBQUE7SUFDckIscUdBQW9DLENBQUE7SUFDcEMsbUZBQTJCLENBQUE7SUFDM0IsbUdBQW1DLENBQUE7SUFDbkMseUhBQThDLENBQUE7SUFDOUMsK0VBQXlCLENBQUE7SUFDekIsK0ZBQWlDLENBQUE7SUFDakMsdUVBQXFCLENBQUE7SUFDckIsdUdBQXFDLENBQUE7SUFDckMscUVBQW9CLENBQUE7SUFDcEIsaUpBQTBELENBQUE7SUFDMUQsbUZBQTJCLENBQUE7SUFDM0IsdUhBQTZDLENBQUE7SUFDN0MsdUhBQTZDLENBQUE7SUFDN0MsMkhBQStDLENBQUE7SUFDL0MsbUhBQTJDLENBQUE7SUFDM0MscUZBQTRCLENBQUE7SUFDNUIsbUhBQTJDLENBQUE7SUFDM0MsbUdBQW1DLENBQUE7SUFDbkMseUhBQThDLENBQUE7SUFDOUMsK0dBQXlDLENBQUE7SUFDekMsK0ZBQWlDLENBQUE7SUFDakMseUdBQXNDLENBQUE7SUFDdEMsbUdBQW1DLENBQUE7SUFDbkMsdUVBQXFCLENBQUE7SUFDckIsK0VBQXlCLENBQUE7SUFDekIsK0VBQXlCLENBQUE7SUFDekIscUdBQW9DLENBQUE7SUFDcEMsMkhBQStDLENBQUE7SUFDL0MsMkhBQStDLENBQUE7SUFDL0MsMkhBQStDLENBQUE7SUFDL0MscUdBQW9DLENBQUE7SUFDcEMsMkVBQXVCLENBQUE7SUFDdkIsMkVBQXVCLENBQUE7SUFDdkIsdUZBQTZCLENBQUE7SUFDN0IsaUZBQTBCLENBQUE7SUFDMUIsMkZBQStCLENBQUE7SUFDL0IsMkZBQStCLENBQUE7SUFDL0IseUZBQThCLENBQUE7SUFDOUIsaUdBQWtDLENBQUE7SUFDbEMseUdBQXNDLENBQUE7SUFDdEMsbUhBQTJDLENBQUE7SUFDM0MseUZBQThCLENBQUE7SUFDOUIsNkZBQWdDLENBQUE7SUFDaEMscUZBQTRCLENBQUE7SUFDNUIscUZBQTRCLENBQUE7SUFDNUIseUVBQXNCLENBQUE7SUFDdEIsdUVBQXFCLENBQUE7SUFDckIsaUdBQWtDLENBQUE7SUFDbEMsaUZBQTBCLENBQUE7SUFDMUIsK0VBQXlCLENBQUE7SUFDekIscUdBQW9DLENBQUE7SUFDcEMscUZBQTRCLENBQUE7SUFDNUIsK0dBQXlDLENBQUE7SUFDekMsdUZBQTZCLENBQUE7SUFDN0IsaUZBQTBCLENBQUE7SUFDMUIsdUZBQTZCLENBQUE7SUFDN0IscUdBQW9DLENBQUE7SUFDcEMsdUdBQXFDLENBQUE7SUFDckMseUZBQThCLENBQUE7SUFDOUIsdUVBQXFCLENBQUE7SUFDckIsbUZBQTJCLENBQUE7SUFDM0IscUdBQW9DLENBQUE7SUFDcEMsaUZBQTBCLENBQUE7SUFDMUIscUlBQW9ELENBQUE7SUFDcEQsNkZBQWdDLENBQUE7SUFDaEMscUZBQTRCLENBQUE7SUFDNUIsNkZBQWdDLENBQUE7SUFDaEMsbUZBQTJCLENBQUE7SUFDM0IsaUhBQTBDLENBQUE7SUFDMUMseUdBQXNDLENBQUE7SUFDdEMsdUdBQXFDLENBQUE7SUFDckMseUVBQXNCLENBQUE7SUFDdEIscUVBQW9CLENBQUE7SUFDcEIsMkZBQStCLENBQUE7SUFDL0IsdUZBQTZCLENBQUE7SUFDN0IsNkZBQWdDLENBQUE7SUFDaEMsdUdBQXFDLENBQUE7SUFDckMsK0hBQWlELENBQUE7SUFDakQsdUdBQXFDLENBQUE7SUFDckMsdUZBQTZCLENBQUE7SUFDN0IsNkVBQXdCLENBQUE7SUFDeEIsdUhBQTZDLENBQUE7SUFDN0MsK0hBQWlELENBQUE7SUFDakQsNkdBQXdDLENBQUE7SUFDeEMsbUlBQW1ELENBQUE7SUFDbkQsdUZBQTZCLENBQUE7SUFDN0IsbUdBQW1DLENBQUE7SUFDbkMsMkhBQStDLENBQUE7SUFDL0MseUZBQThCLENBQUE7SUFDOUIsNkVBQXdCLENBQUE7SUFDeEIsbUdBQW1DLENBQUE7SUFDbkMsaUhBQTBDLENBQUE7SUFDMUMsdUhBQTZDLENBQUE7SUFDN0MseUlBQXNELENBQUE7SUFDdEQsdUVBQXFCLENBQUE7SUFDckIseUZBQThCLENBQUE7SUFDOUIsbUdBQW1DLENBQUE7SUFDbkMsMkdBQXVDLENBQUE7SUFDdkMsMkdBQXVDLENBQUE7SUFDdkMsMkhBQStDLENBQUE7SUFDL0MsbUhBQTJDLENBQUE7SUFDM0MsbUpBQTJELENBQUE7SUFDM0QsNklBQXdELENBQUE7SUFDeEQsNkZBQWdDLENBQUE7SUFDaEMsNkZBQWdDLENBQUE7SUFDaEMscUhBQTRDLENBQUE7SUFDNUMsK0lBQXlELENBQUE7SUFDekQsbUpBQTJELENBQUE7SUFDM0QsdUlBQXFELENBQUE7SUFDckQsNkdBQXdDLENBQUE7SUFDeEMsdUlBQXFELENBQUE7SUFDckQsdUlBQXFELENBQUE7SUFDckQsaUhBQTBDLENBQUE7SUFDMUMscUtBQW9FLENBQUE7SUFDcEUseUhBQThDLENBQUE7SUFDOUMscUdBQW9DLENBQUE7SUFDcEMsbUhBQTJDLENBQUE7SUFDM0MsbUhBQTJDLENBQUE7SUFDM0MsMkVBQXVCLENBQUE7SUFDdkIsbUlBQW1ELENBQUE7SUFDbkQseUdBQXNDLENBQUE7SUFDdEMscUVBQW9CLENBQUE7SUFDcEIsdUVBQXFCLENBQUE7SUFDckIsdUVBQXFCLENBQUE7SUFDckIsMkVBQXVCLENBQUE7SUFDdkIsbUZBQTJCLENBQUE7SUFDM0IsbUZBQTJCLENBQUE7SUFDM0IsK0VBQXlCLENBQUE7SUFDekIscUZBQTRCLENBQUE7SUFDNUIscUdBQW9DLENBQUE7SUFDcEMscUdBQW9DLENBQUE7SUFDcEMsMkdBQXVDLENBQUE7SUFDdkMseUdBQXNDLENBQUE7SUFDdEMseUdBQXNDLENBQUE7SUFDdEMsaUdBQWtDLENBQUE7SUFDbEMsK0dBQXlDLENBQUE7SUFDekMsdUdBQXFDLENBQUE7SUFDckMsK0VBQXlCLENBQUE7SUFDekIsNkdBQXdDLENBQUE7SUFDeEMsd0lBQXNELENBQUE7SUFDdEQsa0pBQTJELENBQUE7SUFDM0Qsd0hBQThDLENBQUE7SUFDOUMsc0dBQXFDLENBQUE7SUFDckMsMEhBQStDLENBQUE7SUFDL0MsOEZBQWlDLENBQUE7SUFDakMsa0dBQW1DLENBQUE7SUFDbkMsNEZBQWdDLENBQUE7SUFDaEMsZ0dBQWtDLENBQUE7SUFDbEMsd0ZBQThCLENBQUE7SUFDOUIsd0hBQThDLENBQUE7SUFDOUMsb0ZBQTRCLENBQUE7SUFDNUIsa0lBQW1ELENBQUE7SUFDbkQsb0hBQTRDLENBQUE7SUFDNUMsZ0ZBQTBCLENBQUE7SUFDMUIsZ0ZBQTBCLENBQUE7SUFDMUIsMEdBQXVDLENBQUE7SUFDdkMsMElBQXVELENBQUE7SUFDdkQsb0lBQW9ELENBQUE7SUFDcEQsNElBQXdELENBQUE7SUFDeEQsc0ZBQTZCLENBQUE7SUFDN0Isb0dBQW9DLENBQUE7SUFDcEMsb0hBQTRDLENBQUE7SUFDNUMsc0hBQTZDLENBQUE7SUFDN0Msd0lBQXNELENBQUE7SUFDdEQsMEhBQStDLENBQUE7SUFDL0Msc0hBQTZDLENBQUE7SUFDN0MsOEdBQXlDLENBQUE7SUFDekMsd0dBQXNDLENBQUE7SUFDdEMsOEdBQXlDLENBQUE7SUFDekMsOEZBQWlDLENBQUE7SUFDakMsMEZBQStCLENBQUE7SUFDL0IsMEhBQStDLENBQUE7SUFDL0MsOEdBQXlDLENBQUE7SUFDekMsb0ZBQTRCLENBQUE7SUFDNUIsd0pBQThELENBQUE7SUFDOUQsb0lBQW9ELENBQUE7SUFDcEQsb0tBQW9FLENBQUE7SUFDcEUsd0xBQThFLENBQUE7SUFDOUUsd01BQXNGLENBQUE7SUFDdEYsb0pBQTRELENBQUE7SUFDNUQsa0pBQTJELENBQUE7SUFDM0QsOEhBQWlELENBQUE7SUFDakQsd0dBQXNDLENBQUE7SUFDdEMsNEZBQWdDLENBQUE7SUFDaEMsZ0dBQWtDLENBQUE7SUFDbEMsc0dBQXFDLENBQUE7SUFDckMsb0hBQTRDLENBQUE7SUFDNUMsNEdBQXdDLENBQUE7SUFDeEMsOEZBQWlDLENBQUE7SUFDakMsMElBQXVELENBQUE7SUFDdkQsc0lBQXFELENBQUE7SUFDckQsd0dBQXNDLENBQUE7SUFDdEMsMEhBQStDLENBQUE7SUFDL0MsZ0hBQTBDLENBQUE7SUFDMUMsd0dBQXNDLENBQUE7SUFDdEMsZ0dBQWtDLENBQUE7SUFDbEMsc0ZBQTZCLENBQUE7SUFDN0Isc0ZBQTZCLENBQUE7SUFDN0Isd0VBQXNCLENBQUE7SUFDdEIsNEhBQWdELENBQUE7SUFDaEQsZ0dBQWtDLENBQUE7SUFDbEMsb0lBQW9ELENBQUE7SUFDcEQsZ0hBQTBDLENBQUE7SUFDMUMsOEZBQWlDLENBQUE7SUFDakMsd0lBQXNELENBQUE7SUFDdEQsa0ZBQTJCLENBQUE7SUFDM0Isa0dBQW1DLENBQUE7SUFDbkMsc0dBQXFDLENBQUE7SUFDckMsMEdBQXVDLENBQUE7SUFDdkMsa0hBQTJDLENBQUE7SUFDM0MsMEZBQStCLENBQUE7QUFDbkMsQ0FBQyxFQXBVVyxjQUFjLDhCQUFkLGNBQWMsUUFvVXpCIn0=