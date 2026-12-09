import { type WarnFunction } from "./message-components";
import type * as Types from "../../types/namespaced";
export declare function fromRaw(embed: Types.Channels.RawEmbed, warn?: WarnFunction): Types.Channels.Embed;
export declare function toRaw(embed: Types.Channels.EmbedOptions): Types.Channels.RawEmbed;
