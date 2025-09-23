"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const app_1 = require("firebase-admin/app");
const firestore_1 = require("firebase-admin/firestore");
const promises_1 = require("fs/promises");
// import path from 'path'; // path モジュールは不要になるのでコメントアウトまたは削除
// --- 設定 --- 
const serviceAccountPath = './schedule/schedule-303c6-firebase-adminsdk-fbsvc-41f914a853.json';
const usersJsonPath = './schedule/src/data/users.json';
const eventTypesJsonPath = './schedule/src/data/event-types.json';
const eventsJsonPath = './schedule/src/data/events.json';
// ------------
let db;
// --- データ移行関数 --- 
async function migrateCollection(collectionName, jsonFilePath, transformFn) {
    // ... (この関数の中身は変更なし)
    console.log(`Migrating ${collectionName} from ${jsonFilePath}...`);
    try {
        const fileData = await (0, promises_1.readFile)(jsonFilePath, 'utf-8');
        let items = JSON.parse(fileData);
        if (!Array.isArray(items)) {
            throw new Error('JSON data is not an array.');
        }
        const batch = db.batch();
        const collectionRef = db.collection(collectionName);
        console.log(`Found ${items.length} items for ${collectionName}.`);
        let count = 0;
        for (const item of items) {
            let docData = transformFn ? transformFn(item) : item;
            const docId = item.id || item.key;
            const docRef = docId ? collectionRef.doc(docId) : collectionRef.doc();
            if (docId) {
                delete docData.id;
                delete docData.key;
            }
            batch.set(docRef, docData);
            count++;
            if (count % 499 === 0) {
                console.log(`Committing batch for ${collectionName} (${count}/${items.length})...`);
                await batch.commit();
            }
        }
        if (count > 0) {
            console.log(`Committing final batch for ${collectionName} (${count}/${items.length})...`);
            await batch.commit();
        }
        console.log(`Successfully migrated ${count} documents to ${collectionName}.`);
    }
    catch (error) {
        if (error.code === 'ENOENT') {
            console.error(`Error: JSON file not found at ${jsonFilePath}`);
        }
        else {
            console.error(`Error migrating ${collectionName}:`, error);
        }
        throw error;
    }
}
// イベントデータ変換関数
function transformEventData(event) {
    // ... (この関数の中身は変更なし)
    return {
        title: event.title || '',
        type: event.type || '',
        start: firestore_1.Timestamp.fromDate(new Date(event.start)),
        end: firestore_1.Timestamp.fromDate(new Date(event.end)),
        isAllDay: event.isAllDay || false,
        participantIds: Array.isArray(event.participants) ? event.participants : [],
        location: event.location || '',
        description: event.description || '',
    };
}
// --- メイン処理関数 (async IIFE の代わり) --- 
async function main() {
    // Firebase Admin SDK の初期化 (main 関数内に移動)
    try {
        const serviceAccount = JSON.parse(await (0, promises_1.readFile)(serviceAccountPath, 'utf8'));
        (0, app_1.initializeApp)({
            credential: (0, app_1.cert)(serviceAccount)
        });
        db = (0, firestore_1.getFirestore)(); // db 変数に代入
        console.log('Firebase Admin SDK initialized successfully.');
    }
    catch (error) {
        console.error('Error initializing Firebase Admin SDK:', error);
        console.error(`\nPlease ensure the service account key file exists at: ${serviceAccountPath}`);
        process.exit(1);
    }
    // 移行実行
    try {
        await migrateCollection('users', usersJsonPath);
        await migrateCollection('eventTypes', eventTypesJsonPath);
        await migrateCollection('events', eventsJsonPath, transformEventData);
        console.log('\nData migration completed successfully!');
    }
    catch (error) {
        console.error('\nData migration failed.');
        process.exit(1);
    }
}
// スクリプトのエントリーポイント
main();
