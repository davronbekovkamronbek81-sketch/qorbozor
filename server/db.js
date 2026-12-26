// Maʼlumotlar bazasi: SQLite (Node ichida keladi, alohida oʻrnatish kerak emas)
import {DatabaseSync} from 'node:sqlite';
import {mkdirSync} from 'node:fs';
import {join} from 'node:path';
import {SCHEMA} from './core.js';
export const DATA=process.env.DATA_DIR||'./data';
mkdirSync(join(DATA,'uploads'),{recursive:true});
export const FILE=join(DATA,'dokon.db');
export const db=new DatabaseSync(FILE);
db.exec('PRAGMA journal_mode=WAL;PRAGMA foreign_keys=ON;PRAGMA busy_timeout=5000;PRAGMA synchronous=FULL;'+SCHEMA);
const memo=new Map,st=q=>{let s=memo.get(q);if(!s)memo.set(q,s=db.prepare(q));return s};
export const get=(q,...a)=>st(q).get(...a),all=(q,...a)=>st(q).all(...a),run=(q,...a)=>st(q).run(...a);
let depth=0;
// Hammasi yoki hech narsa: xato boʻlsa barcha oʻzgarish bekor boʻladi
export function tx(f){if(depth)return f();db.exec('BEGIN IMMEDIATE');depth=1;try{const r=f();db.exec('COMMIT');return r}catch(e){db.exec('ROLLBACK');throw e}finally{depth=0}}
