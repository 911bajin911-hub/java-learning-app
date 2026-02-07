export interface CurriculumChapter {
  id: number;
  title: string;
  phase: 1 | 2 | 3;
  phaseLabel: string;
  description: string;
  topics: string[];
}

export const chapters: CurriculumChapter[] = [
  // Phase 1: Java基礎（Bronze相当）
  { id: 1, title: "Java入門", phase: 1, phaseLabel: "Bronze", description: "Javaの基本的な仕組みと最初のプログラム", topics: ["JDK", "JRE", "JVM", "Hello World", "コンパイルと実行"] },
  { id: 2, title: "変数とデータ型", phase: 1, phaseLabel: "Bronze", description: "データの種類と変数の使い方", topics: ["プリミティブ型", "参照型", "リテラル", "型変換", "var"] },
  { id: 3, title: "演算子", phase: 1, phaseLabel: "Bronze", description: "計算や比較を行う演算子", topics: ["算術", "比較", "論理", "ビット", "三項", "instanceof"] },
  { id: 4, title: "制御構文", phase: 1, phaseLabel: "Bronze", description: "条件分岐でプログラムの流れを制御", topics: ["if/else", "switch", "switch式", "パターンマッチング"] },
  { id: 5, title: "ループ", phase: 1, phaseLabel: "Bronze", description: "繰り返し処理の基本", topics: ["for", "while", "do-while", "拡張for", "break/continue", "ラベル"] },
  { id: 6, title: "配列", phase: 1, phaseLabel: "Bronze", description: "複数のデータをまとめて管理", topics: ["一次元", "多次元", "Arrays クラス", "コピー", "ソート"] },
  { id: 7, title: "メソッド", phase: 1, phaseLabel: "Bronze", description: "処理をまとめて再利用する", topics: ["定義", "オーバーロード", "可変長引数", "static", "再帰"] },
  { id: 8, title: "クラスとオブジェクト基礎", phase: 1, phaseLabel: "Bronze", description: "オブジェクト指向の第一歩", topics: ["フィールド", "コンストラクタ", "this", "アクセス修飾子", "カプセル化"] },

  // Phase 2: オブジェクト指向・中級（Silver相当）
  { id: 9, title: "継承", phase: 2, phaseLabel: "Silver", description: "クラスの機能を引き継ぐ", topics: ["extends", "super", "メソッドオーバーライド", "Objectクラス"] },
  { id: 10, title: "ポリモーフィズム", phase: 2, phaseLabel: "Silver", description: "同じインターフェースで異なる振る舞い", topics: ["アップキャスト", "ダウンキャスト", "動的バインディング"] },
  { id: 11, title: "抽象クラスとインターフェース", phase: 2, phaseLabel: "Silver", description: "設計の抽象化テクニック", topics: ["abstract", "interface", "default/static メソッド", "sealed"] },
  { id: 12, title: "例外処理", phase: 2, phaseLabel: "Silver", description: "エラーを適切に処理する", topics: ["try-catch-finally", "throws", "カスタム例外", "try-with-resources"] },
  { id: 13, title: "文字列操作", phase: 2, phaseLabel: "Silver", description: "文字列の基本操作と応用", topics: ["String", "StringBuilder", "StringBuffer", "テキストブロック"] },
  { id: 14, title: "ラッパークラスとAutoboxing", phase: 2, phaseLabel: "Silver", description: "プリミティブ型のオブジェクト化", topics: ["Integer", "Double等", "オートボクシング", "アンボクシング"] },
  { id: 15, title: "コレクション基礎", phase: 2, phaseLabel: "Silver", description: "データ構造の使い方", topics: ["List", "Set", "Map", "Iterator", "Comparable/Comparator"] },
  { id: 16, title: "ジェネリクス", phase: 2, phaseLabel: "Silver", description: "型安全なプログラミング", topics: ["型パラメータ", "境界型", "ワイルドカード", "型消去"] },
  { id: 17, title: "ラムダ式", phase: 2, phaseLabel: "Silver", description: "関数型プログラミングの基礎", topics: ["関数型インターフェース", "ラムダ構文", "メソッド参照"] },
  { id: 18, title: "Enum と レコード", phase: 2, phaseLabel: "Silver", description: "特殊なクラス定義", topics: ["enum定義", "メソッド付きenum", "record", "sealed classes"] },

  // Phase 3: 上級・実務（Gold相当）
  { id: 19, title: "Stream API", phase: 3, phaseLabel: "Gold", description: "コレクションの関数型操作", topics: ["生成", "中間操作", "終端操作", "Collectors", "並列ストリーム"] },
  { id: 20, title: "日付・時刻API", phase: 3, phaseLabel: "Gold", description: "モダンな日付・時刻の扱い方", topics: ["LocalDate/Time", "ZonedDateTime", "Duration", "Period", "フォーマット"] },
  { id: 21, title: "ファイルI/O と NIO.2", phase: 3, phaseLabel: "Gold", description: "ファイル操作の基本と応用", topics: ["Path", "Files", "InputStream/OutputStream", "Reader/Writer", "シリアライズ"] },
  { id: 22, title: "並行処理 基礎", phase: 3, phaseLabel: "Gold", description: "マルチスレッドの基本", topics: ["Thread", "Runnable", "synchronized", "wait/notify", "デッドロック"] },
  { id: 23, title: "並行処理 応用", phase: 3, phaseLabel: "Gold", description: "モダンな並行処理フレームワーク", topics: ["ExecutorService", "Future", "CompletableFuture", "並行コレクション"] },
  { id: 24, title: "JDBC", phase: 3, phaseLabel: "Gold", description: "データベースアクセスの基本", topics: ["DriverManager", "Connection", "PreparedStatement", "ResultSet", "トランザクション"] },
  { id: 25, title: "アノテーションとリフレクション", phase: 3, phaseLabel: "Gold", description: "メタプログラミング技法", topics: ["標準アノテーション", "カスタムアノテーション", "リフレクションAPI"] },
  { id: 26, title: "モジュールシステム", phase: 3, phaseLabel: "Gold", description: "Java Platform Module System", topics: ["module-info.java", "exports", "requires", "services", "移行"] },
];

export const phases = [
  { phase: 1 as const, label: "Phase 1: Java基礎", sublabel: "Bronze相当", color: "text-amber-700" },
  { phase: 2 as const, label: "Phase 2: オブジェクト指向・中級", sublabel: "Silver相当", color: "text-slate-500" },
  { phase: 3 as const, label: "Phase 3: 上級・実務", sublabel: "Gold相当", color: "text-yellow-500" },
];
