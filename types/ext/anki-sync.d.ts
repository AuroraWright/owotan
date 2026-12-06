/*
 * Copyright (C) 2026  Yomitan Authors
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with this program.  If not, see <https://www.gnu.org/licenses/>.
 */

/** What the server's `meta` method tells about the collection. */
export type Meta = {
    /** When the collection was last changed, in milliseconds. */
    mod: number;
    /** When the collection last needed a full sync, in milliseconds. */
    scm: number;
    /** The number of the next sync. */
    usn: number;
    /** Whether the server allows syncing. */
    cont: boolean;
    msg: string;
};

/** The ids of objects deleted since a sync. */
export type Graves = {
    cards: number[];
    notes: number[];
    decks: number[];
};

export type Notetype = {
    id: number;
    name: string;
    fieldNames: string[];
    /** Whether its cards are made from cloze deletions, rather than one for each template. */
    cloze: boolean;
    templateCount: number;
    /** The deck that the first template's cards are added to instead of the note's, if it has one. */
    deckOverrideId: number | null;
};

export type Deck = {
    id: number;
    /** The names of the deck and its parents, separated by `::`. */
    name: string;
    filtered: boolean;
    /** The deck's preset, or null for a filtered deck. */
    presetId: number | null;
};

/** The changes that a sync sends with `applyChanges`, which are not sent in chunks. */
export type UnchunkedChanges = {
    /** The tags that the client added. */
    tags?: string[];
    /** The collection's config, which replaces the server's. Only a client whose collection is newer sends it. */
    config?: Record<string, unknown>;
    /** When the collection was created, in seconds, which review due dates count from. Sent with `config`. */
    creationStamp?: number;
};

export type Changes = {
    notetypes: Notetype[];
    decks: Deck[];
    deckPresets: DeckPreset[];
    /** The collection's config, which the server only sends if the client's collection is not newer. */
    config: Record<string, unknown> | null;
    /** When the collection was created, in seconds, sent with `config`. */
    creationStamp: number | null;
};

export type ChunkNote = {
    id: number;
    notetypeId: number;
    fields: string[];
};

export type ChunkCard = {
    id: number;
    noteId: number;
    /** The deck the card belongs to, which is not the filtered deck it may be in. */
    deckId: number;
};

export type Chunk = {
    done: boolean;
    notes: ChunkNote[];
    cards: ChunkCard[];
    reviewCount: number;
};

/**
 * A note as a sync sends it: id, guid, note type id, modified (seconds), usn, tags, fields, sort field, checksum,
 * flags, data.
 */
export type NoteRow = [number, string, number, number, number, string, string, string, string, number, string];

/**
 * A card as a sync sends it: id, note id, deck id, template, modified (seconds), usn, type, queue, due, interval,
 * ease factor, reviews, lapses, left, original due, original deck id, flags, data.
 */
export type CardRow = [number, number, number, number, number, number, number, number, number, number, number, number, number, number, number, number, number, string];

/** The counts of a collection's objects that a sync compares before it finishes. */
export type SanityCheckCounts = {
    cards: number;
    notes: number;
    reviews: number;
    notetypes: number;
    decks: number;
    deckPresets: number;
};

/** How the copy logs in. */
export type Login = {
    /** The URL of the sync server that the user gave. */
    serverUrl: string;
    /** The URL that requests are sent to, which the server may have redirected to. */
    endpoint: string;
    username: string;
    hostKey: string;
};

/** Which state of the collection the copy has. */
export type SyncState = {
    usn: number;
    scm: number;
    /** When the copy was last made the same as the collection, in milliseconds. */
    updatedAt: number;
    /**
     * The number of reviews in the collection, which the copy does not keep, or null if they were not counted. Reading
     * the whole collection stops before its reviews, which can be many more than its notes.
     */
    reviewCount: number | null;
};

/** A note added since the copy was updated, which the copy does not have until it is updated after a sync. */
export type PendingNote = {
    key: string;
    modelName: string;
    deckName: string;
    addedAt: number;
};

export type StoredNote = {
    id: number;
    notetypeId: number;
    /** The first field as Anki compares it to find duplicates. */
    key: string;
};

export type StoredCard = {
    id: number;
    noteId: number;
    deckId: number;
};

/** A deck preset (deck config). */
export type DeckPreset = {
    id: number;
    /** Whether new cards are put in a random position in the queue of new cards, rather than at its end. */
    randomOrder: boolean;
};

export type StateRecord =
    {name: 'login', value: Login} |
    {name: 'sync', value: SyncState} |
    {name: 'pending', value: PendingNote[]} |
    {name: 'checkedAt', value: number};

export type Status = {
    serverUrl: string;
    username: string;
    /** When the copy was last made the same as the collection, or null if it has never been. */
    updatedAt: number | null;
    noteCount: number;
};

export type UpdateProgress = {
    noteCount: number;
};

export type CollectionInfo = {
    deckNames: string[];
    models: {name: string, fieldNames: string[]}[];
};
