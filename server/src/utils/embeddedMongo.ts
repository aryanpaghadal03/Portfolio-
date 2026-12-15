import net from 'node:net';
import fs from 'node:fs';
import path from 'node:path';
import { BSON, BSONRegExp, Long, ObjectId } from 'bson';

type Doc = Record<string, unknown>;

interface EmbeddedMongoOptions {
  dbName?: string;
  persistPath?: string;
}

const cloneValue = <T>(val: T): T => {
  if (val === null || typeof val !== 'object') return val;
  if (val instanceof Date) return new Date(val.getTime()) as T;
  if (val instanceof ObjectId) return new ObjectId(val.toHexString()) as T;
  if (val instanceof RegExp) return new RegExp(val.source, val.flags) as T;
  if (val instanceof BSONRegExp) return new BSONRegExp(val.pattern, val.options) as T;
  if (Array.isArray(val)) return val.map(cloneValue) as T;
  const out: Doc = {};
  for (const [k, v] of Object.entries(val as Doc)) {
    out[k] = cloneValue(v);
  }
  return out as T;
};

const valuesEqual = (a: unknown, b: unknown): boolean => {
  if (a === b) return true;
  if (a instanceof ObjectId && b instanceof ObjectId) return a.equals(b);
  if (a instanceof ObjectId && typeof b === 'string') return a.toHexString() === b;
  if (typeof a === 'string' && b instanceof ObjectId) return a === b.toHexString();
  if (a instanceof Date && b instanceof Date) return a.getTime() === b.getTime();
  return false;
};

const getByPath = (obj: Doc, fieldPath: string): unknown => {
  const parts = fieldPath.split('.');
  let curr: unknown = obj;
  for (const part of parts) {
    if (curr === null || curr === undefined || typeof curr !== 'object') return undefined;
    curr = (curr as Doc)[part];
  }
  return curr;
};

const setByPath = (obj: Doc, fieldPath: string, value: unknown): void => {
  const parts = fieldPath.split('.');
  let curr: Doc = obj;
  for (let i = 0; i < parts.length - 1; i++) {
    const key = parts[i];
    if (!curr[key] || typeof curr[key] !== 'object') {
      curr[key] = {};
    }
    curr = curr[key] as Doc;
  }
  curr[parts[parts.length - 1]] = cloneValue(value);
};

const deleteByPath = (obj: Doc, fieldPath: string): void => {
  const parts = fieldPath.split('.');
  let curr: Doc = obj;
  for (let i = 0; i < parts.length - 1; i++) {
    const key = parts[i];
    if (!curr[key] || typeof curr[key] !== 'object') return;
    curr = curr[key] as Doc;
  }
  delete curr[parts[parts.length - 1]];
};

const toRegExp = (cond: unknown, options?: unknown): RegExp | null => {
  if (cond instanceof RegExp) return cond;
  if (cond instanceof BSONRegExp) return new RegExp(cond.pattern, cond.options);
  if (typeof cond === 'string') {
    return new RegExp(cond, typeof options === 'string' ? options : '');
  }
  return null;
};

const matchFieldCondition = (fieldVal: unknown, condition: unknown): boolean => {
  if (condition instanceof RegExp || condition instanceof BSONRegExp) {
    const re = toRegExp(condition)!;
    if (Array.isArray(fieldVal)) {
      return fieldVal.some((item) => typeof item === 'string' && re.test(item));
    }
    return typeof fieldVal === 'string' && re.test(fieldVal);
  }

  if (
    condition !== null &&
    typeof condition === 'object' &&
    !(condition instanceof ObjectId) &&
    !(condition instanceof Date) &&
    !Array.isArray(condition)
  ) {
    const ops = condition as Doc;
    const keys = Object.keys(ops);
    if (keys.some((k) => k.startsWith('$'))) {
      for (const [op, target] of Object.entries(ops)) {
        switch (op) {
          case '$eq':
            if (!valuesEqual(fieldVal, target)) return false;
            break;
          case '$ne':
            if (valuesEqual(fieldVal, target)) return false;
            break;
          case '$in': {
            const arr = Array.isArray(target) ? target : [];
            if (Array.isArray(fieldVal)) {
              if (!fieldVal.some((fv) => arr.some((t) => valuesEqual(fv, t)))) return false;
            } else if (!arr.some((t) => valuesEqual(fieldVal, t))) {
              return false;
            }
            break;
          }
          case '$nin': {
            const arr = Array.isArray(target) ? target : [];
            if (Array.isArray(fieldVal)) {
              if (fieldVal.some((fv) => arr.some((t) => valuesEqual(fv, t)))) return false;
            } else if (arr.some((t) => valuesEqual(fieldVal, t))) {
              return false;
            }
            break;
          }
          case '$gt':
            if (fieldVal === undefined || fieldVal === null || compareValues(fieldVal, target) <= 0)
              return false;
            break;
          case '$gte':
            if (fieldVal === undefined || fieldVal === null || compareValues(fieldVal, target) < 0)
              return false;
            break;
          case '$lt':
            if (fieldVal === undefined || fieldVal === null || compareValues(fieldVal, target) >= 0)
              return false;
            break;
          case '$lte':
            if (fieldVal === undefined || fieldVal === null || compareValues(fieldVal, target) > 0)
              return false;
            break;
          case '$exists':
            if (Boolean(target) !== (fieldVal !== undefined)) return false;
            break;
          case '$regex': {
            const re = toRegExp(target, ops.$options);
            if (!re) return false;
            if (Array.isArray(fieldVal)) {
              if (!fieldVal.some((item) => typeof item === 'string' && re.test(item))) return false;
            } else if (typeof fieldVal !== 'string' || !re.test(fieldVal)) {
              return false;
            }
            break;
          }
          case '$options':
            break;
          default:
            break;
        }
      }
      return true;
    }
  }

  if (Array.isArray(fieldVal) && !Array.isArray(condition)) {
    return fieldVal.some((item) => valuesEqual(item, condition));
  }
  return valuesEqual(fieldVal, condition);
};

const matchesFilter = (doc: Doc, filter?: Doc): boolean => {
  if (!filter || Object.keys(filter).length === 0) return true;

  for (const [key, value] of Object.entries(filter)) {
    if (key === '$or' && Array.isArray(value)) {
      if (!value.some((sub) => matchesFilter(doc, sub as Doc))) return false;
      continue;
    }
    if (key === '$and' && Array.isArray(value)) {
      if (!value.every((sub) => matchesFilter(doc, sub as Doc))) return false;
      continue;
    }
    if (key === '$nor' && Array.isArray(value)) {
      if (value.some((sub) => matchesFilter(doc, sub as Doc))) return false;
      continue;
    }
    const fieldVal = getByPath(doc, key);
    if (!matchFieldCondition(fieldVal, value)) return false;
  }
  return true;
};

const compareValues = (a: unknown, b: unknown): number => {
  if (a === b) return 0;
  if (a === undefined || a === null) return -1;
  if (b === undefined || b === null) return 1;
  if (a instanceof Date && b instanceof Date) return a.getTime() - b.getTime();
  if (typeof a === 'boolean' && typeof b === 'boolean') return Number(a) - Number(b);
  if (typeof a === 'number' && typeof b === 'number') return a - b;
  return String(a).localeCompare(String(b));
};

const sortDocs = (docs: Doc[], sortSpec?: Doc): Doc[] => {
  if (!sortSpec || Object.keys(sortSpec).length === 0) return docs;
  const entries = Object.entries(sortSpec);
  return [...docs].sort((a, b) => {
    for (const [field, dir] of entries) {
      const cmp = compareValues(getByPath(a, field), getByPath(b, field));
      if (cmp !== 0) {
        return Number(dir) < 0 ? -cmp : cmp;
      }
    }
    return 0;
  });
};

const applyProjection = (doc: Doc, projection?: Doc): Doc => {
  if (!projection || Object.keys(projection).length === 0) return cloneValue(doc);
  const entries = Object.entries(projection);
  const isExclusion = entries.some(([, v]) => v === 0 || v === false);
  if (isExclusion) {
    const out = cloneValue(doc);
    for (const [k, v] of entries) {
      if (v === 0 || v === false) delete out[k];
    }
    return out;
  }
  const out: Doc = {};
  if (projection._id !== 0 && projection._id !== false && doc._id !== undefined) {
    out._id = cloneValue(doc._id);
  }
  for (const [k, v] of entries) {
    if (v) {
      const val = getByPath(doc, k);
      if (val !== undefined) setByPath(out, k, val);
    }
  }
  return out;
};

const applyUpdate = (doc: Doc, update: Doc): void => {
  const hasOperators = Object.keys(update).some((k) => k.startsWith('$'));
  if (!hasOperators) {
    const id = doc._id;
    for (const key of Object.keys(doc)) {
      delete doc[key];
    }
    Object.assign(doc, cloneValue(update));
    if (id !== undefined && doc._id === undefined) doc._id = id;
    return;
  }

  for (const [op, fields] of Object.entries(update)) {
    if (!fields || typeof fields !== 'object') continue;
    const map = fields as Doc;
    switch (op) {
      case '$set':
        for (const [pathKey, val] of Object.entries(map)) {
          setByPath(doc, pathKey, val);
        }
        break;
      case '$setOnInsert':
        break;
      case '$unset':
        for (const pathKey of Object.keys(map)) {
          deleteByPath(doc, pathKey);
        }
        break;
      case '$inc':
        for (const [pathKey, delta] of Object.entries(map)) {
          const curr = Number(getByPath(doc, pathKey) || 0);
          setByPath(doc, pathKey, curr + Number(delta));
        }
        break;
      case '$push':
        for (const [pathKey, val] of Object.entries(map)) {
          const curr = getByPath(doc, pathKey);
          const arr = Array.isArray(curr) ? [...curr] : [];
          arr.push(cloneValue(val));
          setByPath(doc, pathKey, arr);
        }
        break;
      case '$addToSet':
        for (const [pathKey, val] of Object.entries(map)) {
          const curr = getByPath(doc, pathKey);
          const arr = Array.isArray(curr) ? [...curr] : [];
          if (!arr.some((item) => valuesEqual(item, val))) {
            arr.push(cloneValue(val));
          }
          setByPath(doc, pathKey, arr);
        }
        break;
      default:
        break;
    }
  }
};

export class EmbeddedMongoServer {
  private server: net.Server | null = null;
  private sockets = new Set<net.Socket>();
  private collections = new Map<string, Doc[]>();
  private port = 0;
  private dbName: string;
  private persistPath?: string;

  constructor(options: EmbeddedMongoOptions = {}) {
    this.dbName = options.dbName || 'portfolio';
    this.persistPath = options.persistPath;
    if (this.persistPath) {
      this.loadFromDisk();
    }
  }

  private getCollection(nsOrName: string): Doc[] {
    const name = nsOrName.includes('.') ? nsOrName.split('.').slice(1).join('.') : nsOrName;
    if (!this.collections.has(name)) {
      this.collections.set(name, []);
    }
    return this.collections.get(name)!;
  }

  private loadFromDisk(): void {
    if (!this.persistPath || !fs.existsSync(this.persistPath)) return;
    try {
      const raw = fs.readFileSync(this.persistPath, 'utf8');
      const parsed = BSON.EJSON.parse(raw) as Record<string, Doc[]>;
      for (const [col, docs] of Object.entries(parsed)) {
        this.collections.set(col, Array.isArray(docs) ? docs : []);
      }
    } catch {
      // Ignore corrupt cache and start clean
    }
  }

  private saveToDisk(): void {
    if (!this.persistPath) return;
    try {
      fs.mkdirSync(path.dirname(this.persistPath), { recursive: true });
      const data: Record<string, Doc[]> = {};
      for (const [col, docs] of this.collections.entries()) {
        data[col] = docs;
      }
      fs.writeFileSync(this.persistPath, BSON.EJSON.stringify(data, { relaxed: false }), 'utf8');
    } catch {
      // Non-fatal persistence error
    }
  }

  private handleCommand(cmd: Doc, sequences: Record<string, Doc[]>): Doc {
    if (cmd.hello || cmd.isMaster || cmd.ismaster) {
      return {
        isWritablePrimary: true,
        ismaster: true,
        maxBsonObjectSize: 16777216,
        maxMessageSizeBytes: 48000000,
        maxWriteBatchSize: 100000,
        localTime: new Date(),
        logicalSessionTimeoutMinutes: 30,
        connectionId: 1,
        minWireVersion: 0,
        maxWireVersion: 21,
        readOnly: false,
        ok: 1,
      };
    }

    if (cmd.ping || cmd.endSessions || cmd.dropDatabase || cmd.drop) {
      if (cmd.dropDatabase) {
        this.collections.clear();
        this.saveToDisk();
      } else if (typeof cmd.drop === 'string') {
        this.collections.delete(cmd.drop);
        this.saveToDisk();
      }
      return { ok: 1 };
    }

    if (cmd.buildInfo || cmd.buildinfo) {
      return { version: '7.0.0', versionArray: [7, 0, 0, 0], ok: 1 };
    }

    if (cmd.createIndexes) {
      const indexes = Array.isArray(cmd.indexes) ? cmd.indexes : [];
      return {
        createdCollectionAutomatically: false,
        numIndexesBefore: 1,
        numIndexesAfter: 1 + indexes.length,
        ok: 1,
      };
    }

    if (cmd.create) {
      this.getCollection(String(cmd.create));
      return { ok: 1 };
    }

    if (cmd.listCollections) {
      const firstBatch = Array.from(this.collections.keys()).map((name) => ({
        name,
        type: 'collection',
        options: {},
        info: { readOnly: false },
      }));
      return {
        cursor: { id: Long.fromNumber(0), ns: `${this.dbName}.$cmd.listCollections`, firstBatch },
        ok: 1,
      };
    }

    if (cmd.listIndexes) {
      const col = String(cmd.listIndexes);
      return {
        cursor: {
          id: Long.fromNumber(0),
          ns: `${this.dbName}.${col}`,
          firstBatch: [{ v: 2, key: { _id: 1 }, name: '_id_' }],
        },
        ok: 1,
      };
    }

    if (typeof cmd.insert === 'string') {
      const col = this.getCollection(cmd.insert);
      const docs = (sequences.documents || (cmd.documents as Doc[]) || []).map((d) => {
        const copy = cloneValue(d);
        if (copy._id === undefined) copy._id = new ObjectId();
        return copy;
      });
      col.push(...docs);
      this.saveToDisk();
      return { n: docs.length, ok: 1 };
    }

    if (typeof cmd.find === 'string') {
      const col = this.getCollection(cmd.find);
      const filter = (cmd.filter as Doc) || {};
      let matched = col.filter((d) => matchesFilter(d, filter));
      if (cmd.sort) matched = sortDocs(matched, cmd.sort as Doc);
      const skip = typeof cmd.skip === 'number' ? cmd.skip : 0;
      const limit = typeof cmd.limit === 'number' && cmd.limit > 0 ? cmd.limit : undefined;
      if (skip > 0) matched = matched.slice(skip);
      if (limit !== undefined) matched = matched.slice(0, limit);
      const firstBatch = matched.map((d) => applyProjection(d, cmd.projection as Doc));
      return {
        cursor: {
          id: Long.fromNumber(0),
          ns: `${this.dbName}.${cmd.find}`,
          firstBatch,
        },
        ok: 1,
      };
    }

    if (typeof cmd.count === 'string') {
      const col = this.getCollection(cmd.count);
      const query = (cmd.query as Doc) || {};
      const n = col.filter((d) => matchesFilter(d, query)).length;
      return { n, ok: 1 };
    }

    if (typeof cmd.aggregate === 'string') {
      const col = this.getCollection(cmd.aggregate);
      const pipeline = Array.isArray(cmd.pipeline) ? (cmd.pipeline as Doc[]) : [];
      let working = col.map((d) => cloneValue(d));
      for (const stage of pipeline) {
        if (stage.$match) {
          working = working.filter((d) => matchesFilter(d, stage.$match as Doc));
        } else if (stage.$sort) {
          working = sortDocs(working, stage.$sort as Doc);
        } else if (typeof stage.$skip === 'number') {
          working = working.slice(stage.$skip);
        } else if (typeof stage.$limit === 'number') {
          working = working.slice(0, stage.$limit);
        } else if (typeof stage.$count === 'string') {
          working = working.length > 0 ? [{ [stage.$count]: working.length }] : [];
        } else if (stage.$group) {
          const groupSpec = stage.$group as Doc;
          const nSpec = groupSpec.n as Doc | undefined;
          if (nSpec && nSpec.$sum === 1) {
            working = working.length > 0 ? [{ _id: groupSpec._id ?? null, n: working.length }] : [];
          }
        }
      }
      return {
        cursor: {
          id: Long.fromNumber(0),
          ns: `${this.dbName}.${cmd.aggregate}`,
          firstBatch: working,
        },
        ok: 1,
      };
    }

    if (typeof cmd.update === 'string') {
      const col = this.getCollection(cmd.update);
      const updates = (sequences.updates || (cmd.updates as Doc[]) || []) as Array<{
        q: Doc;
        u: Doc;
        multi?: boolean;
        upsert?: boolean;
      }>;
      let matchedCount = 0;
      let modifiedCount = 0;
      const upserted: Array<{ index: number; _id: unknown }> = [];

      updates.forEach((u, idx) => {
        const targets = col.filter((d) => matchesFilter(d, u.q));
        if (targets.length === 0 && u.upsert) {
          const created: Doc = { _id: new ObjectId() };
          applyUpdate(created, u.u);
          col.push(created);
          matchedCount += 1;
          upserted.push({ index: idx, _id: created._id });
        } else {
          const toModify = u.multi ? targets : targets.slice(0, 1);
          for (const doc of toModify) {
            matchedCount += 1;
            applyUpdate(doc, u.u);
            modifiedCount += 1;
          }
        }
      });

      this.saveToDisk();
      return {
        n: matchedCount,
        nModified: modifiedCount,
        ...(upserted.length > 0 ? { upserted } : {}),
        ok: 1,
      };
    }

    if (typeof cmd.delete === 'string') {
      const col = this.getCollection(cmd.delete);
      const deletes = (sequences.deletes || (cmd.deletes as Doc[]) || []) as Array<{
        q: Doc;
        limit?: number;
      }>;
      let deletedCount = 0;
      for (const del of deletes) {
        const limitOne = del.limit === 1;
        for (let i = col.length - 1; i >= 0; i--) {
          if (matchesFilter(col[i], del.q)) {
            col.splice(i, 1);
            deletedCount += 1;
            if (limitOne) break;
          }
        }
      }
      this.saveToDisk();
      return { n: deletedCount, ok: 1 };
    }

    if (typeof cmd.findAndModify === 'string') {
      const col = this.getCollection(cmd.findAndModify);
      const query = (cmd.query as Doc) || {};
      let candidates = col.filter((d) => matchesFilter(d, query));
      if (cmd.sort) candidates = sortDocs(candidates, cmd.sort as Doc);
      const target = candidates[0];

      if (cmd.remove) {
        if (!target) {
          return { value: null, lastErrorObject: { n: 0 }, ok: 1 };
        }
        const idx = col.indexOf(target);
        if (idx !== -1) col.splice(idx, 1);
        this.saveToDisk();
        return {
          value: applyProjection(target, cmd.fields as Doc),
          lastErrorObject: { n: 1 },
          ok: 1,
        };
      }

      if (!target) {
        if (!cmd.upsert) {
          return { value: null, lastErrorObject: { n: 0, updatedExisting: false }, ok: 1 };
        }
        const created: Doc = { _id: new ObjectId() };
        if (cmd.update) applyUpdate(created, cmd.update as Doc);
        col.push(created);
        this.saveToDisk();
        return {
          value: cmd.new ? applyProjection(created, cmd.fields as Doc) : null,
          lastErrorObject: { n: 1, updatedExisting: false, upserted: created._id },
          ok: 1,
        };
      }

      const before = cloneValue(target);
      if (cmd.update) applyUpdate(target, cmd.update as Doc);
      this.saveToDisk();
      const resultDoc = cmd.new ? target : before;
      return {
        value: applyProjection(resultDoc, cmd.fields as Doc),
        lastErrorObject: { n: 1, updatedExisting: true },
        ok: 1,
      };
    }

    return { ok: 1 };
  }

  private buildOpReply(requestId: number, doc: Doc): Buffer {
    const bsonBuf = Buffer.from(BSON.serialize(doc));
    const totalLen = 16 + 20 + bsonBuf.length;
    const buf = Buffer.allocUnsafe(totalLen);
    buf.writeInt32LE(totalLen, 0);
    buf.writeInt32LE(requestId + 1, 4);
    buf.writeInt32LE(requestId, 8);
    buf.writeInt32LE(1, 12); // OP_REPLY
    buf.writeInt32LE(0, 16); // responseFlags
    buf.writeBigInt64LE(0n, 20); // cursorID
    buf.writeInt32LE(0, 28); // startingFrom
    buf.writeInt32LE(1, 32); // numberReturned
    bsonBuf.copy(buf, 36);
    return buf;
  }

  private buildOpMsg(requestId: number, doc: Doc): Buffer {
    const bsonBuf = Buffer.from(BSON.serialize(doc));
    const totalLen = 16 + 4 + 1 + bsonBuf.length;
    const buf = Buffer.allocUnsafe(totalLen);
    buf.writeInt32LE(totalLen, 0);
    buf.writeInt32LE(requestId + 1, 4);
    buf.writeInt32LE(requestId, 8);
    buf.writeInt32LE(2013, 12); // OP_MSG
    buf.writeUInt32LE(0, 16); // flagBits
    buf.writeUInt8(0, 20); // section kind 0
    bsonBuf.copy(buf, 21);
    return buf;
  }

  private handleMessage(msg: Buffer): Buffer | null {
    const requestId = msg.readInt32LE(4);
    const opCode = msg.readInt32LE(12);

    if (opCode === 2004) {
      // OP_QUERY
      let offset = 20; // header (16) + flags (4)
      const nullIdx = msg.indexOf(0, offset);
      offset = nullIdx + 1 + 8; // skip cstring + numberToSkip + numberToReturn
      const docSize = msg.readInt32LE(offset);
      const cmd = BSON.deserialize(msg.subarray(offset, offset + docSize)) as Doc;
      const reply = this.handleCommand(cmd, {});
      return this.buildOpReply(requestId, reply);
    }

    if (opCode === 2013) {
      // OP_MSG
      let offset = 20; // header (16) + flagBits (4)
      let mainCmd: Doc = {};
      const sequences: Record<string, Doc[]> = {};

      while (offset < msg.length) {
        const kind = msg.readUInt8(offset);
        offset += 1;
        if (kind === 0) {
          const docSize = msg.readInt32LE(offset);
          mainCmd = BSON.deserialize(msg.subarray(offset, offset + docSize)) as Doc;
          offset += docSize;
        } else if (kind === 1) {
          const seqSize = msg.readInt32LE(offset);
          const seqEnd = offset + seqSize;
          offset += 4;
          const nullIdx = msg.indexOf(0, offset);
          const identifier = msg.toString('utf8', offset, nullIdx);
          offset = nullIdx + 1;
          const docs: Doc[] = [];
          while (offset < seqEnd) {
            const docSize = msg.readInt32LE(offset);
            docs.push(BSON.deserialize(msg.subarray(offset, offset + docSize)) as Doc);
            offset += docSize;
          }
          sequences[identifier] = docs;
        } else {
          break;
        }
      }

      const reply = this.handleCommand(mainCmd, sequences);
      return this.buildOpMsg(requestId, reply);
    }

    return null;
  }

  async start(): Promise<string> {
    if (this.server) return this.getUri();
    this.server = net.createServer((socket) => {
      this.sockets.add(socket);
      socket.on('close', () => this.sockets.delete(socket));
      socket.on('error', () => this.sockets.delete(socket));
      let buffer: Buffer = Buffer.alloc(0);
      socket.on('data', (chunk) => {
        const chunkBuf = typeof chunk === 'string' ? Buffer.from(chunk) : chunk;
        buffer = Buffer.concat([buffer, chunkBuf]);
        while (buffer.length >= 4) {
          const msgLen = buffer.readInt32LE(0);
          if (buffer.length < msgLen) break;
          const packet = buffer.subarray(0, msgLen);
          buffer = buffer.subarray(msgLen);
          const response = this.handleMessage(packet);
          if (response) socket.write(response);
        }
      });
    });

    await new Promise<void>((resolve, reject) => {
      this.server!.once('error', reject);
      this.server!.listen(0, '127.0.0.1', () => {
        const addr = this.server!.address();
        if (addr && typeof addr === 'object') {
          this.port = addr.port;
        }
        resolve();
      });
    });

    return this.getUri();
  }

  getUri(): string {
    return `mongodb://127.0.0.1:${this.port}/${this.dbName}`;
  }

  async stop(): Promise<void> {
    if (!this.server) return;
    for (const socket of this.sockets) {
      socket.destroy();
    }
    this.sockets.clear();
    await new Promise<void>((resolve) => {
      this.server!.close(() => resolve());
    });
    this.server = null;
  }
}
