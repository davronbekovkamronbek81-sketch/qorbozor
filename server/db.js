// Maʼlumotlar bazasi: SQLite (Node ichida keladi, alohida oʻrnatish kerak emas)
import {DatabaseSync} from 'node:sqlite';
import {mkdirSync} from 'node:fs';
import {join} from 'node:path';

export const DATA=process.env.DATA_DIR||'./data';
mkdirSync(join(DATA,'uploads'),{recursive:true});
export const db=new DatabaseSync(join(DATA,'qorbozor.db'));
db.exec(`PRAGMA journal_mode=WAL;PRAGMA foreign_keys=ON;PRAGMA busy_timeout=5000;PRAGMA synchronous=FULL;
CREATE TABLE IF NOT EXISTS users(id INTEGER PRIMARY KEY,phone TEXT UNIQUE NOT NULL,name TEXT NOT NULL,pass TEXT NOT NULL,city TEXT DEFAULT 'Toshkent',addr TEXT DEFAULT '',role TEXT NOT NULL DEFAULT 'user',state TEXT DEFAULT '{}',created INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS sessions(token TEXT PRIMARY KEY,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,expires INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS products(id INTEGER PRIMARY KEY,user_id INTEGER REFERENCES users(id),nm TEXT NOT NULL,cat TEXT NOT NULL,sub TEXT NOT NULL,price INTEGER NOT NULL CHECK(price>0),old INTEGER NOT NULL DEFAULT 0,stock INTEGER NOT NULL CHECK(stock>=0),seller TEXT NOT NULL,col TEXT NOT NULL,siz TEXT NOT NULL,art TEXT NOT NULL,d TEXT NOT NULL,sp TEXT NOT NULL,img TEXT NOT NULL DEFAULT '',status TEXT NOT NULL DEFAULT 'pending',created INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS points(id INTEGER PRIMARY KEY,city TEXT NOT NULL,name TEXT NOT NULL,hours TEXT NOT NULL,active INTEGER NOT NULL DEFAULT 1);
CREATE TABLE IF NOT EXISTS promos(code TEXT PRIMARY KEY,pct INTEGER NOT NULL CHECK(pct BETWEEN 1 AND 90));
CREATE TABLE IF NOT EXISTS orders(id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL REFERENCES users(id),status TEXT NOT NULL,pay TEXT NOT NULL,pay_state TEXT NOT NULL,sum INTEGER NOT NULL,ship INTEGER NOT NULL,promo TEXT NOT NULL,way TEXT NOT NULL,dest TEXT NOT NULL,name TEXT NOT NULL,phone TEXT NOT NULL,note TEXT NOT NULL,code TEXT NOT NULL,held INTEGER NOT NULL DEFAULT 1,created INTEGER NOT NULL,expires INTEGER NOT NULL DEFAULT 0);
CREATE TABLE IF NOT EXISTS items(order_id INTEGER NOT NULL REFERENCES orders(id),product_id INTEGER NOT NULL REFERENCES products(id),nm TEXT NOT NULL,c INTEGER NOT NULL,s TEXT NOT NULL,q INTEGER NOT NULL CHECK(q>0),price INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS reviews(product_id INTEGER NOT NULL REFERENCES products(id),user_id INTEGER NOT NULL REFERENCES users(id),stars INTEGER NOT NULL CHECK(stars BETWEEN 1 AND 5),text TEXT NOT NULL,created INTEGER NOT NULL,PRIMARY KEY(product_id,user_id));
CREATE TABLE IF NOT EXISTS payme(n INTEGER PRIMARY KEY AUTOINCREMENT,id TEXT UNIQUE NOT NULL,order_id INTEGER NOT NULL REFERENCES orders(id),amount INTEGER NOT NULL,time INTEGER NOT NULL,state INTEGER NOT NULL,reason INTEGER,created INTEGER NOT NULL,performed INTEGER NOT NULL DEFAULT 0,cancelled INTEGER NOT NULL DEFAULT 0);
CREATE TABLE IF NOT EXISTS click(id INTEGER PRIMARY KEY AUTOINCREMENT,trans TEXT UNIQUE NOT NULL,paydoc TEXT NOT NULL,order_id INTEGER NOT NULL REFERENCES orders(id),state INTEGER NOT NULL,created INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS o_user ON orders(user_id);CREATE INDEX IF NOT EXISTS o_status ON orders(status);CREATE INDEX IF NOT EXISTS i_order ON items(order_id);CREATE INDEX IF NOT EXISTS i_prod ON items(product_id);CREATE INDEX IF NOT EXISTS pm_order ON payme(order_id);
INSERT OR IGNORE INTO sqlite_sequence(name,seq) SELECT 'orders',1000 WHERE NOT EXISTS(SELECT 1 FROM sqlite_sequence WHERE name='orders');`);
const memo=new Map,st=q=>{let s=memo.get(q);if(!s)memo.set(q,s=db.prepare(q));return s};
export const get=(q,...a)=>st(q).get(...a),all=(q,...a)=>st(q).all(...a),run=(q,...a)=>st(q).run(...a);
let depth=0;
// Hammasi yoki hech narsa: xato boʻlsa barcha oʻzgarish bekor boʻladi
export function tx(f){if(depth)return f();db.exec('BEGIN IMMEDIATE');depth=1;try{const r=f();db.exec('COMMIT');return r}catch(e){db.exec('ROLLBACK');throw e}finally{depth=0}}
