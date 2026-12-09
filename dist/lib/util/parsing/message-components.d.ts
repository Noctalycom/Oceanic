import type * as Types from "../../types/namespaced";
export type WarnFunction = (message: string) => void;
export declare function fromRaw<T extends Types.Channels.RawComponent>(component: T, warn?: WarnFunction): Types.Channels.ToComponentFromRaw<T> | null;
export declare function arrayFromRaw<T extends Types.Channels.RawComponent>(components: Array<T>, warn?: WarnFunction): Array<Types.Channels.ToComponentFromRaw<T>>;
export declare function toRaw<T extends Types.Channels.Component>(component: T): Types.Channels.ToRawFromComponent<T>;
