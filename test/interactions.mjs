// Checks how answers to interactions are queued and authorized, against a local server standing in for Discord.
//
//   pnpm exec tsc -p tsconfig.json   (the test loads ./dist)
//   node --test test/interactions.mjs
import assert from "node:assert/strict";
import { once } from "node:events";
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { after, before, beforeEach, test } from "node:test";
import { setTimeout as sleep } from "node:timers/promises";

const require = createRequire(import.meta.url);
const { Client } = require(process.env.OCEANIC_PATH ?? "../dist/lib/index.js");

const APPLICATION = "700000000000000000";
const DEFERRED_UPDATE_MESSAGE = 6;
const token = index => String(index).padStart(80, "t");
const interactionID = index => String(800000000000000000n + BigInt(index));

// requests received and not answered yet
let waiting = [];
let received = [];
let rest;
const server = createServer((req, res) => {
    received.push({ auth: req.headers.authorization, path: req.url.split("?")[0] });
    waiting.push((headers = {}) => { res.writeHead(204, headers).end(); });
});

const acknowledge = index => rest.interactions.createInteractionResponse(interactionID(index), token(index), { type: DEFERRED_UPDATE_MESSAGE });
const followUp = index => rest.webhooks.deleteMessage(APPLICATION, token(index), "900000000000000000");
const untilReceived = async (count) => {
    for (let tries = 0; received.length < count && tries < 200; tries++) await sleep(5);
    assert.equal(received.length, count);
};
const answerAll = (headers) => { for (const respond of waiting.splice(0)) respond(headers); };

before(async () => {
    server.listen(0, "127.0.0.1");
    await once(server, "listening");
});
after(() => { server.closeAllConnections(); server.close(); });
beforeEach(() => {
    waiting = [];
    received = [];
    ({ rest } = new Client({ auth: "Bot secret", rest: { baseURL: `http://127.0.0.1:${server.address().port}` } }));
});

for (const [name, send] of [["answers", acknowledge], ["follow-ups", followUp]]) {
    test(`${name} of different interactions are sent at the same time`, async () => {
        const sent = Array.from({ length: 50 }, (_, index) => send(index));
        await untilReceived(50);
        answerAll();
        await Promise.all(sent);
        assert.deepEqual(Object.keys(rest.handler.ratelimits), []);
    });
}

test("requests of one interaction are sent one by one", async () => {
    const sent = [followUp(1), followUp(1), followUp(1)];
    for (let count = 1; count <= 3; count++) {
        await untilReceived(count);
        await sleep(30);
        assert.equal(received.length, count);
        answerAll();
    }
    await Promise.all(sent);
});

test("requests authorized by a token leave the client's out", async () => {
    const sent = [
        acknowledge(1),
        followUp(1),
        rest.webhooks.delete(APPLICATION),
        rest.channels.deleteMessage("600000000000000000", "900000000000000000"),
    ];
    await untilReceived(4);
    answerAll();
    await Promise.all(sent);

    const auth = Object.fromEntries(received.map(request => [request.path, request.auth]));
    assert.deepEqual(auth, {
        [`/interactions/${interactionID(1)}/${token(1)}/callback`]: undefined,
        [`/webhooks/${APPLICATION}/${token(1)}/messages/900000000000000000`]: undefined,
        [`/webhooks/${APPLICATION}`]: "Bot secret",
        "/channels/600000000000000000/messages/900000000000000000": "Bot secret",
    });
});

test("a token's bucket is kept until its ratelimit resets", async () => {
    const first = followUp(1);
    await untilReceived(1);
    answerAll({ "x-ratelimit-limit": "5", "x-ratelimit-remaining": "0", "x-ratelimit-reset-after": "0.3" });
    await first;
    assert.equal(Object.keys(rest.handler.ratelimits).length, 1);

    const second = followUp(1);
    await sleep(100);
    assert.equal(received.length, 1);
    await untilReceived(2);
    answerAll({ "x-ratelimit-limit": "5", "x-ratelimit-remaining": "0", "x-ratelimit-reset-after": "0.1" });
    await second;
    await sleep(200);
    assert.deepEqual(Object.keys(rest.handler.ratelimits), []);
});

test("a token's bucket outlives a ratelimit extended by a later response", async () => {
    const first = followUp(1);
    await untilReceived(1);
    answerAll({ "x-ratelimit-limit": "5", "x-ratelimit-remaining": "4", "x-ratelimit-reset-after": "0.2" });
    await first;
    const second = followUp(1);
    await untilReceived(2);
    answerAll({ "x-ratelimit-limit": "5", "x-ratelimit-remaining": "0", "x-ratelimit-reset-after": "0.6" });
    await second;

    await sleep(350);
    const third = followUp(1);
    await sleep(100);
    assert.equal(received.length, 2);
    await untilReceived(3);
    answerAll();
    await third;
    assert.deepEqual(Object.keys(rest.handler.ratelimits), []);
});
