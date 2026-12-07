/** @module REST/Miscellaneous */
import Soundboard from "../structures/Soundboard";
import type RESTManager from "../rest/RESTManager";
import type * as Types from "../types/namespaced";
/** Methods that don't fit anywhere else. Located at {@link Client#rest | Client#rest}{@link RESTManager#misc | .misc}. */
export default class Miscellaneous {
    private _manager;
    constructor(manager: RESTManager);
    /**
     * Get the default soundboard sounds.
     * @caching This method **does not** cache its result.
     * @see [List Default Soundboard Sounds](https://discord.com/developers/docs/resources/soundboard#list-default-soundboard-sounds)
     */
    getDefaultSoundboardSounds(): Promise<Array<Soundboard>>;
    /**
     * Get a sticker.
     * @param stickerID The ID of the sticker to get.
     * @caching This method **may** cache its result. The result will not be cached if the guild is not cached, or if the sticker is not a guild sticker.
     * @caches {@link Guild#stickers | Guild#stickers}
     * @see [Get Sticker](https://discord.com/developers/docs/resources/sticker#get-sticker)
     */
    getSticker(stickerID: string): Promise<Types.Guilds.Sticker>;
    /**
     * Get a default sticker pack.
     * @caching This method **does not** cache its result.
     * @see [Get Sticker Pack](https://discord.com/developers/docs/resources/sticker#get-sticker-pack)
     */
    getStickerPack(stickerPackID: string): Promise<Types.Guilds.StickerPack>;
    /**
     * Get the default sticker packs.
     * @caching This method **does not** cache its result.
     * @see [List Sticker Packs](https://discord.com/developers/docs/resources/sticker#list-sticker-packs)
     */
    getStickerPacks(): Promise<Array<Types.Guilds.StickerPack>>;
    /**
     * Get the list of usable voice regions.
     * @caching This method **does not** cache its result.
     * @see [List Voice Regions](https://discord.com/developers/docs/resources/voice#list-voice-regions)
     */
    getVoiceRegions(): Promise<Array<Types.Voice.VoiceRegion>>;
    /**
     * Refresh expired attachment URLs.
     * @param urls The CDN urls to refresh.
     * @see [Refresh Attachment URLs (docs.discord.food)](https://docs.discord.food/topics/cloud-uploads#refresh-attachment-urls)
     */
    refreshAttachmentURLs(urls: Array<string>): Promise<Types.Misc.RefreshAttachmentURLsResponse>;
}
