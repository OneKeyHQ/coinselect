"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isUrl = void 0;
const MAX_URL_LENGTH = 2048;
// Keep the supported schemes and simple paths. Each component has a distinct delimiter.
const URL_SHAPE = /^(?:https?|wss?):\/\/[a-z0-9][a-z0-9.-]*(?::[0-9]{1,5})?(?:\/[a-z0-9_/-]*)?$/i;
const isUrl = (value) => {
    if (typeof value !== "string" || value.length > MAX_URL_LENGTH || !URL_SHAPE.test(value)) {
        return false;
    }
    try {
        return new URL(value).hostname.length > 0;
    } catch {
        return false;
    }
};
exports.isUrl = isUrl;
