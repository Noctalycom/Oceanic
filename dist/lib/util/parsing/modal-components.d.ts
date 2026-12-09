import type { WarnFunction } from "./message-components";
import type * as Types from "../../types/namespaced";
export declare function fromRaw<T extends Types.Interactions.RawModalSubmitComponentsActionRow | Types.Interactions.RawModalSubmitComponentsLabel | Types.Interactions.RawModalSubmitComponents>(component: T, warn?: WarnFunction): Types.Interactions.ToModalSubmitComponentFromRaw<T> | null;
export declare function arrayFromRaw<T extends Types.Interactions.RawModalSubmitComponentsActionRow | Types.Interactions.RawModalSubmitComponentsLabel | Types.Interactions.RawModalSubmitComponents>(components: Array<T>, warn?: WarnFunction): Array<Types.Interactions.ToModalSubmitComponentFromRaw<T>>;
export declare function toRaw<T extends Types.Interactions.ModalSubmitComponentsActionRow | Types.Interactions.ModalSubmitComponentsLabel | Types.Interactions.ModalSubmitComponents>(component: T): Types.Interactions.ToRawFromModalSubmitComponent<T>;
