"use strict";
/** @module Errors */
Object.defineProperty(exports, "__esModule", { value: true });
exports.FrozenModificationError = exports.NotImplementedError = exports.RateLimitedError = exports.GatewayError = exports.DependencyError = exports.WrapperError = exports.UncachedError = exports.UncaughtError = void 0;
const node_util_1 = require("node:util");
/** An error that is thrown when we encounter an error, and no `error` listeners are present. */
class UncaughtError extends Error {
    name = "UncaughtError";
    constructor(error) {
        super("Uncaught 'error' event", { cause: error });
    }
}
exports.UncaughtError = UncaughtError;
/** An error ancountered when an object is unexpectedly not cached. */
class UncachedError extends Error {
    name = "UncachedError";
    constructor(...args) {
        let message;
        if (args.length === 1) {
            [message] = args;
        }
        else {
            const [clazz, property, intent, client] = args;
            message = client?.options.restMode ? `${clazz.constructor.name}#${property} is not present in rest mode.` : `${clazz.constructor.name}#${property} is not present if you don't have the ${intent} intent.`;
        }
        super(message);
    }
}
exports.UncachedError = UncachedError;
/** An error encountered within {@link InteractionOptionsWrapper | InteractionOptionsWrapper} & {@link SelectMenuValuesWrapper | SelectMenuValuesWrapper}. */
class WrapperError extends Error {
    name = "WrapperError";
    constructor(message) {
        super(message);
    }
}
exports.WrapperError = WrapperError;
/** An error encountered when a needed dependency is missing. */
class DependencyError extends Error {
    name = "DependencyError";
    constructor(message) {
        super(message);
    }
}
exports.DependencyError = DependencyError;
/** A gateway error. */
class GatewayError extends Error {
    code;
    name = "GatewayError";
    constructor(message, code) {
        super(message);
        this.code = code;
    }
}
exports.GatewayError = GatewayError;
class RateLimitedError extends Error {
    delay;
    name = "RateLimitedError";
    constructor(message, delay) {
        super(message);
        this.delay = delay;
    }
}
exports.RateLimitedError = RateLimitedError;
class NotImplementedError extends Error {
    name = "NotImplementedError";
    constructor(message = "Not implemented") {
        super(message);
    }
}
exports.NotImplementedError = NotImplementedError;
class FrozenModificationError extends Error {
    name = "FrozenModificationError";
    /** The type of modification that was attempted. */
    operation;
    /** The full path to the modified property, from the root of the frozen object. */
    path;
    property;
    constructor(detail, prop, operation, path, value) {
        let message = "An attempt was made to modify a frozen object";
        if (operation) {
            const target = path ?? String(prop);
            message += operation === "set" ? ` (set ${target} to ${(0, node_util_1.inspect)(value, { depth: 1, breakLength: Infinity, maxStringLength: 100 })})` : ` (${operation} ${target})`;
        }
        if (detail) {
            message += `: ${detail}`;
        }
        super(message);
        this.operation = operation;
        this.path = path;
        this.property = prop;
    }
}
exports.FrozenModificationError = FrozenModificationError;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiRXJyb3JzLmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiLi4vLi4vLi4vbGliL3V0aWwvRXJyb3JzLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7QUFBQSxxQkFBcUI7OztBQUVyQix5Q0FBb0M7QUFLcEMsZ0dBQWdHO0FBQ2hHLE1BQWEsYUFBYyxTQUFRLEtBQUs7SUFDM0IsSUFBSSxHQUFHLGVBQWUsQ0FBQztJQUNoQyxZQUFZLEtBQXFCO1FBQzdCLEtBQUssQ0FBQyx3QkFBd0IsRUFBRSxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsQ0FBQyxDQUFDO0lBQ3RELENBQUM7Q0FDSjtBQUxELHNDQUtDO0FBRUQsc0VBQXNFO0FBQ3RFLE1BQWEsYUFBYyxTQUFRLEtBQUs7SUFDM0IsSUFBSSxHQUFHLGVBQWUsQ0FBQztJQUNoQyxZQUFZLEdBQUcsSUFBaUc7UUFDNUcsSUFBSSxPQUFlLENBQUM7UUFDcEIsSUFBSSxJQUFJLENBQUMsTUFBTSxLQUFLLENBQUMsRUFBRSxDQUFDO1lBQ3BCLENBQUMsT0FBTyxDQUFDLEdBQUcsSUFBSSxDQUFDO1FBQ3JCLENBQUM7YUFBTSxDQUFDO1lBQ0osTUFBTSxDQUFDLEtBQUssRUFBRSxRQUFRLEVBQUUsTUFBTSxFQUFFLE1BQU0sQ0FBQyxHQUFHLElBQUksQ0FBQztZQUMvQyxPQUFPLEdBQUcsTUFBTSxFQUFFLE9BQU8sQ0FBQyxRQUFRLENBQUMsQ0FBQyxDQUFDLEdBQUcsS0FBSyxDQUFDLFdBQVcsQ0FBQyxJQUFJLElBQUksUUFBUSwrQkFBK0IsQ0FBQyxDQUFDLENBQUMsR0FBRyxLQUFLLENBQUMsV0FBVyxDQUFDLElBQUksSUFBSSxRQUFRLHlDQUF5QyxNQUFNLFVBQVUsQ0FBQztRQUMvTSxDQUFDO1FBRUQsS0FBSyxDQUFDLE9BQU8sQ0FBQyxDQUFDO0lBQ25CLENBQUM7Q0FDSjtBQWJELHNDQWFDO0FBRUQsNkpBQTZKO0FBQzdKLE1BQWEsWUFBYSxTQUFRLEtBQUs7SUFDMUIsSUFBSSxHQUFHLGNBQWMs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