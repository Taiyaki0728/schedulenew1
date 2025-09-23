# スケジュール管理アプリケーション開発プロンプト

## 概要

既存のスケジュール管理ウェブアプリケーション（Firebaseホスティング：https://schedule-303c6.web.app/）の機能を完全に再現した新しいアプリケーションを作成してください。

### アプリの目的
企業向けスケジュール管理・勤怠管理システムで、以下の機能を備えています：
- 従業員のスケジュール管理
- 休暇・残業・休日出勤の申請・承認ワークフロー
- 管理者向けの承認・管理機能
- プッシュ通知によるリアルタイム更新

### 技術スタックの選択について
- **必須**: Firebase Auth, Firestore, Firebase Functions, Firebase Hosting, Firebase Cloud Messaging
- **その他**: フロントエンドフレームワーク、言語、スタイリング、状態管理などはLLMの判断で最適なものを選択してください

## 必須機能一覧

### 🔐 認証・認可機能
- [x] Firebase Authenticationを使用したログイン/ログアウト
- [x] 管理者権限の管理（カスタムクレーム使用）
- [x] ログイン必須ページの保護
- [x] アカウント作成機能（管理者専用）

### 📅 スケジュール管理機能

#### ビュー表示機能
- [x] カレンダービュー（月表示）
- [x] 日付ナビゲーション（前月/次月、前週/次週など）

#### イベントCRUD操作
- [x] イベントの新規作成
- [x] イベントの編集
- [x] イベントの削除
- [x] 参加者の設定・変更
- [x] イベントタイプの選択
- [x] 日時の設定（開始・終了）
- [x] 場所の設定
- [x] 説明・詳細の入力
- [x] 全日イベント/時間指定イベントの選択

#### イベント詳細表示
- [x] イベント詳細モーダル表示
- [x] 参加者一覧表示
- [x] イベント情報の編集アクション
- [x] イベントの削除アクション
- [x] イベント作成者表示

### 🔍 フィルタリング機能
- [x] 参加者フィルター（チェックボックス複数選択）
- [x] イベントタイプフィルター（色付き表示）
- [x] 検索機能（タイトル・説明・場所・参加者名）
- [x] フィルター条件のリアルタイム適用
- [x] フィルター条件のリセット機能
- [x] フィルター結果の統計表示

### 📝 申請・承認システム

#### 休暇申請機能
- [x] 有給休暇申請
- [x] 代休申請
- [x] その他休暇申請
- [x] 全休申請
- [x] 午前半休申請（9:00-13:50）
- [x] 午後半休申請（13:50-18:00）
- [x] 複数日休暇申請
- [x] 休暇理由入力
- [x] 残日数表示（有給・代休）
- [x] 申請履歴表示
- [x] 申請ステータス表示（承認待ち・承認済み・却下）
- [x] 承認前申請の削除機能

#### 残業申請機能
- [x] 残業日時指定
- [x] 残業時間入力
- [x] 残業内容・理由入力
- [x] 残業申請履歴
- [x] 残業承認ワークフロー

#### 休日出勤申請機能
- [x] 休日出勤日指定
- [x] 振替休日設定
- [x] 休日出勤理由入力
- [x] 休日出勤申請履歴
- [x] 休日出勤承認ワークフロー

#### 休暇承認機能（管理者専用）
- [x] 休暇申請一覧表示
- [x] 申請詳細表示
- [x] 承認アクション
- [x] 却下アクション
- [x] 却下理由入力
- [x] 承認履歴管理

### 👥 ユーザー管理機能
- [x] ユーザー一覧表示
- [x] ユーザー情報編集
- [x] ユーザー追加
- [x] ユーザー削除
- [x] ユーザーソート順序カスタマイズ
- [x] 管理者権限設定
- [x] ページアクセス制御
- [x] ユーザー検索機能

### 🏷️ イベントタイプ管理機能
- [x] イベントタイプ一覧表示
- [x] イベントタイプ追加
- [x] イベントタイプ編集（名前・色）
- [x] イベントタイプ削除
- [x] タイプごとの色設定
- [x] タイプ使用状況表示

### 💼 代休管理機能（管理者専用）
- [x] 全ユーザー代休残日数表示
- [x] 個別ユーザー代休増減操作（+1/-1）
- [x] 代休履歴管理
- [x] アクセス権限制御（特定UIDのみ）
- [x] APIレベル権限制御

### ⚙️ 設定機能
- [x] パスワード変更
- [x] FCMトークン管理
- [x] プッシュ通知有効化・無効化
- [x] 通知許可要求
- [x] アカウント設定保存

### 🔔 通知機能
- [x] ブラウザ通知許可要求
- [x] FCMトークン取得・保存
- [x] サーバーサイドトークン管理
- [x] フォアグラウンドメッセージ処理
- [x] アラート通知表示
- [x] 通知履歴管理

### 🎨 UI/UX機能
- [x] レスポンシブデザイン対応
- [x] ダークモード対応
- [x] 日本語UI表示
- [x] ローディング状態表示
- [x] エラーハンドリング
- [x] 確認ダイアログ
- [x] トースト通知
- [x] モバイル最適化



## 技術要件

### 必須要件
- **Authentication**: Firebase Auth
- **Database**: Firestore
- **Cloud Functions**: Firebase Functions
- **Hosting**: Firebase Hosting
- **Notifications**: Firebase Cloud Messaging

### 技術スタック（LLMにお任せ）
- **フロントエンドフレームワーク**: React/Next.js/Vue.js/Nuxt.js などのモダンなフレームワーク
- **プログラミング言語**: TypeScript/JavaScript
- **スタイリング**: Tailwind CSS/CSS Modules/styled-components などのCSSソリューション
- **UIコンポーネントライブラリ**: shadcn/ui/Material-UI/Chakra UI などのコンポーネントライブラリ
- **状態管理**: React hooks + SWR/Zustand/Redux Toolkit などの状態管理ライブラリ
- **日付処理**: date-fns/dayjs/moment.js などの日付処理ライブラリ

### 開発環境（推奨）
- **Package Manager**: npm/yarn/pnpm
- **Linting**: ESLint
- **Build Tool**: フレームワーク内蔵のビルドツール
- **Version Control**: Git

## データベース構成（Firestore）

### コレクション構造

#### 1. users（メインコレクション）
```javascript
{
  // ドキュメントID = Firebase Auth UID
  id: string, // Firebase Auth UID
  name: string,
  email?: string,
  role?: string, // デフォルト: 'user'
  admin?: boolean, // デフォルト: false
  approverChain?: string[], // 承認者チェーン
  remainingPaidLeaveDays: number, // 有給残日数（デフォルト: 20）
  remainingCompensatoryLeaveDays: number, // 代休残日数（デフォルト: 0）
  fcmTokens?: Record<string, any>, // FCMトークンオブジェクト
  createdAt?: Date
}
```
**サブコレクション:**
- `notifications` - 通知履歴
- `fcmTokens` - FCMトークン管理

#### 2. events
```javascript
{
  id: string,
  title: string,
  type: string, // event type key
  start: Timestamp,
  end: Timestamp,
  isAllDay: boolean,
  participantIds: string[], // 参加者UID配列
  location?: string,
  description?: string
}
```

#### 3. eventTypes
```javascript
{
  // ドキュメントID = key
  key: string,
  label: string,
  color: string // Tailwind color class
}
```

#### 4. leaveRequests
```javascript
{
  id: string,
  requesterId: string, // 申請者UID
  leaveType: string,
  startDate: Timestamp,
  endDate: Timestamp,
  isAllDay: boolean,
  reason: string,
  status: 'pending' | 'approved' | 'rejected',
  requestedAt: Timestamp,
  approverId: string | null,
  approvedAt: Timestamp | null,
  relatedEventId: string | null
}
```

#### 5. overtimeRequests（オプション）
```javascript
{
  id: string,
  requesterId: string,
  date: Timestamp,
  startTime: string,
  endTime: string,
  reason?: string,
  status: 'pending' | 'approved' | 'rejected',
  approvedBy?: string,
  approvedAt?: Timestamp,
  requestedAt: Timestamp,
  updatedAt: Timestamp
}
```

#### 6. holidayWorkRequests（オプション）
```javascript
{
  id: string,
  requesterId: string,
  workDate: Timestamp,
  substituteDate: Timestamp, // 振替休日
  reason?: string,
  status: 'pending' | 'approved' | 'rejected',
  approvedBy?: string,
  approvedAt?: Timestamp,
  requestedAt: Timestamp,
  updatedAt: Timestamp
}
```

## APIエンドポイント仕様

### 認証関連
- `GET /api/auth/check` - 認証状態確認
- `POST /api/auth/login` - ログイン
- `POST /api/auth/logout` - ログアウト

### ユーザー管理
- `GET /api/users` - ユーザー一覧取得
- `POST /api/users` - ユーザー作成
- `PUT /api/users/[id]` - ユーザー更新
- `DELETE /api/users/[id]` - ユーザー削除
- `PATCH /api/users/[id]/compensatory-leave` - 代休残日数更新
- `PATCH /api/users/[id]/fcm-token` - FCMトークン更新
- `DELETE /api/users/[id]/fcm-token` - FCMトークン削除

### イベント管理
- `GET /api/events` - イベント一覧取得
- `POST /api/events` - イベント作成
- `PUT /api/events/[id]` - イベント更新
- `DELETE /api/events/[id]` - イベント削除

### イベントタイプ管理
- `GET /api/event-types` - イベントタイプ一覧取得
- `POST /api/event-types` - イベントタイプ作成
- `PUT /api/event-types/[key]` - イベントタイプ更新
- `DELETE /api/event-types/[key]` - イベントタイプ削除

### 申請管理
- `GET /api/leave-requests` - 休暇申請一覧取得
- `POST /api/leave-requests` - 休暇申請作成
- `PUT /api/leave-requests/[id]` - 休暇申請更新（承認/却下）
- `DELETE /api/leave-requests/[id]` - 休暇申請削除

## 主要コンポーネント構成

### レイアウトコンポーネント
- `Layout` - メインのレイアウトコンポーネント
- `Header` - ヘッダー（ナビゲーション・通知ドロップダウン）
- `Sidebar` - サイドバー（フィルター・統計情報）

### スケジュール表示コンポーネント
- `CalendarGrid` - カレンダービュー
- `EventList` - リストビュー
- `WeekView` - 週ビュー
- `DayView` - 日ビュー

### イベント管理コンポーネント
- `EventAddModal` - イベント作成モーダル
- `EventEditModal` - イベント編集モーダル
- `EventDetailModal` - イベント詳細モーダル

### 認証コンポーネント
- `LoginModal` - ログインモーダル
- `SignupModal` - 新規登録モーダル

### 申請関連コンポーネント
- `HolidayWorkRequestForm` - 休日出勤申請フォーム
- `OvertimeRequestForm` - 残業申請フォーム

### UIコンポーネント
- `NotificationDropdown` - 通知ドロップダウン
- `PasswordChangeForm` - パスワード変更フォーム

## ユーザー権限とアクセス制御

### 権限レベル
1. **一般ユーザー**
   - スケジュール閲覧
   - イベント作成・編集・削除（自身のイベントのみ）
   - 各種申請の作成・閲覧
   - 基本設定の変更

2. **管理者**
   - 全ユーザーのスケジュール閲覧
   - 全イベントの管理
   - 申請の承認・却下
   - ユーザー管理
   - イベントタイプ管理
   - 代休残日数管理

### アクセス制御の実装
- **コンポーネントレベル**：条件付きレンダリング
- **APIレベル**：Firebase Admin SDKでの権限チェック
- **ルートレベル**：ミドルウェアでの認証チェック

## UI/UX要件

### デザイン原則
- **レスポンシブデザイン**：モバイル・タブレット・デスクトップ対応
- **ダークモード対応**：システム設定に従う
- **日本語UI**：全てのテキストを日本語で表示
- **直感的な操作**：最小限のクリックで操作可能

### カラースキーム
- **プライマリ**：青系（#3B82F6）
- **セカンダリ**：グレー系
- **アクセント**：イベントタイプによる色分け
- **ステータス**：
  - 承認待ち：黄色
  - 承認済み：緑
  - 却下：赤

### インタラクション
- **ローディング状態**：全ての非同期操作で表示
- **エラーハンドリング**：ユーザーフレンドリーなエラーメッセージ
- **確認ダイアログ**：重要な操作での確認
- **トースト通知**：操作結果のフィードバック

## セキュリティ要件

### Firebaseセキュリティルール
```javascript
// Firestore Security Rules
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // ユーザーコレクション
    match /users/{userId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null &&
        (request.auth.uid == userId || request.auth.token.admin == true);
    }

    // イベントコレクション
    match /events/{eventId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null &&
        (resource.data.createdBy == request.auth.uid || request.auth.token.admin == true);
    }

    // その他のコレクションも同様の権限設定
  }
}
```

### 環境変数
- `NEXT_PUBLIC_FIREBASE_API_KEY`
- `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
- `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
- `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
- `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
- `NEXT_PUBLIC_FIREBASE_APP_ID`
- `NEXT_PUBLIC_FIREBASE_VAPID_KEY`
- `FIREBASE_ADMIN_PRIVATE_KEY`
- `FIREBASE_ADMIN_CLIENT_EMAIL`

## 実装手順

### Phase 1: プロジェクトセットアップと認証
1. プロジェクト作成と技術スタック選定
2. Firebase設定と初期化
3. 基本的なレイアウトとルーティング
4. 認証機能の実装（ログイン/ログアウト/管理者権限）
5. アカウント作成機能（管理者専用）

### Phase 2: スケジュール管理コア機能
1. カレンダービュー（月表示）の実装
2. イベントCRUD操作（作成・編集・削除・詳細表示）
3. 参加者管理とイベントタイプ設定
4. 日付ナビゲーション機能
5. フィルタリング機能（参加者・タイプ・検索）

### Phase 3: 申請・承認システム
1. 休暇申請機能の実装（全種類・全区分対応）
2. 残業申請機能の実装
3. 休日出勤申請機能の実装
4. 休暇承認機能（管理者専用）
5. 申請履歴とステータス管理

### Phase 4: 管理機能と設定
1. ユーザー管理機能（一覧・編集・追加・削除）
2. イベントタイプ管理機能
3. 代休管理機能（管理者専用）
4. 設定機能（パスワード変更・通知設定）
5. FCM通知機能の実装

### Phase 5: UI/UX仕上げとテスト
1. レスポンシブデザイン対応
2. ダークモード対応
3. 日本語UI表示
4. エラーハンドリングと確認ダイアログ
5. 機能テストとUIテスト
6. パフォーマンス最適化
7. Firebase Hostingへのデプロイ

### Phase 6: オプション機能（優先度：低）
1. セッション管理と自動ログアウト
2. パスワードリセット機能
3. リストビュー・週ビュー・日ビューの追加
4. ビュー切り替え機能

## 注意事項

- **必須機能優先**：チェック済みの[x]機能から優先的に実装してください
- **オプション機能**：未チェックの機能はPhase 6で実装検討
- **既存データ互換性**：元のアプリのデータを移行可能にする
- **パフォーマンス**：大量のイベントデータでも快適に動作
- **保守性**：コードの可読性と保守性を重視
- **拡張性**：将来的な機能追加を見据えた設計
- **セキュリティ**：全てのAPIエンドポイントで適切な認証・認可を実装
- **技術スタック**：Firebase関連以外は、LLMが最適と判断した最新技術を使用してください

このプロンプトに基づいて、元のスケジュール管理アプリケーションと同等の機能を備えた新しいアプリケーションを開発してください。
